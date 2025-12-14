import { createServer } from "node:http";
import next from "next";
import { Server } from "socket.io";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { existsSync } from "node:fs";

const dev = process.env.NODE_ENV !== "production";
const hostname = "localhost";
const port = 3000;

const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer(handler);
  const io = new Server(httpServer);

  // Per-tempId lifecycle state
  // genState: tempId -> { finalized: boolean, timers: NodeJS.Timeout[] }
  const genState = new Map();

  const ensureEntry = (tempId) => {
    if (!genState.has(tempId)) {
      genState.set(tempId, { finalized: false, timers: [] });
    }
    return genState.get(tempId);
  };

  const isFinalized = (tempId) => !!genState.get(tempId)?.finalized;

  const trackTimer = (tempId, t) => {
    const entry = ensureEntry(tempId);
    entry.timers.push(t);
    return t;
  };

  const clearTimers = (tempId) => {
    const entry = genState.get(tempId);
    if (!entry) return;
    for (const t of entry.timers) clearTimeout(t);
    entry.timers = [];
  };

  const finalize = (tempId) => {
    const entry = ensureEntry(tempId);
    entry.finalized = true;
    clearTimers(tempId);
    // Cleanup entry later to free memory without racing current callbacks
    setTimeout(() => genState.delete(tempId), 60_000);
  };

  const safeEmit = (event, payload) => {
    const id = payload?.tempId;
    if (id && isFinalized(id)) return;
    io.emit(event, payload);
  };

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    // Simple echo channel
    socket.on("client_message", (msg) => {
      console.log("from client:", msg);
      io.emit("server_message", `echo: ${msg}`);
    });

    socket.on("generate-audio", async (payload) => {
      const { tempId, songDescription, currentUserId } = payload || {};
      if (!tempId) return;

      console.log(`generate-audio requested: ${tempId} by ${currentUserId}`);

      // Initialize lifecycle bucket for this tempId
      ensureEntry(tempId);

      // Initial queued state
      safeEmit("GENERATION_PROGRESS", {
        tempId,
        prompt: songDescription,
        status: "pending",
        progress: 0,
        currentUserId,
      });

      // queued -> generating (5%)
      trackTimer(
        tempId,
        setTimeout(() => {
          if (isFinalized(tempId)) return;
          safeEmit("GENERATION_PROGRESS", {
            tempId,
            prompt: songDescription,
            status: "generating",
            progress: 5,
            currentUserId,
          });
        }, 8000)
      );

      // progress 30% -> 75% -> finalize via API
      trackTimer(
        tempId,
        setTimeout(async () => {
          if (isFinalized(tempId)) return;
          safeEmit("GENERATION_PROGRESS", {
            tempId,
            prompt: songDescription,
            status: "generating",
            progress: 30,
            currentUserId,
          });

          trackTimer(
            tempId,
            setTimeout(async () => {
              if (isFinalized(tempId)) return;
              safeEmit("GENERATION_PROGRESS", {
                tempId,
                prompt: songDescription,
                status: "generating",
                progress: 75,
                currentUserId,
              });

              try {
                const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

                if(songDescription.includes('invalid')){
                  throw new Error('Invalid song description');
                }

                const res = await fetch(`${base}/api/music/create`, {
                  method: "POST",
                  body: JSON.stringify({ song_description: songDescription, user_id: currentUserId }),
                  headers: { "Content-Type": "application/json" },
                });

                const data = await res.json();

                // Persist the result
                try {
                  const dir = path.join(process.cwd(), "data");
                  const filePath = path.join(dir, "generations.json");
                  if (!existsSync(dir)) {
                    await mkdir(dir, { recursive: true });
                  }
                  let generations;
                  if (existsSync(filePath)) {
                    const fileContent = await readFile(filePath, "utf-8");
                    generations = JSON.parse(fileContent);
                  } else {
                    generations = [];
                  }
                  if (generations.length > 0) {
                    generations.unshift(data);
                  } else {
                    generations.push(data);
                  }
                  await writeFile(filePath, JSON.stringify(generations, null, 2));
                  console.log("Successfully wrote new generation to generations.json");
                } catch (fileError) {
                  console.error("Error persisting generation:", fileError);
                }

                if (isFinalized(tempId)) return;
                safeEmit("GENERATION_COMPLETE", {
                  tempId,
                  name: data.name,
                  prompt: data.prompt,
                  status: "completed",
                  progress: 100,
                  currentUserId,
                  data,
                });
                finalize(tempId);
              } catch (err) {
                console.error("music creation failed", err);
                if (isFinalized(tempId)) return;
                safeEmit("GENERATION_FAILED", {
                  tempId,
                  name: songDescription,
                  prompt: songDescription,
                  status: "failed",
                  progress: 0,
                  currentUserId,
                });
                finalize(tempId);
              }
            }, 3000)
          );
        }, 1200)
      );
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected", socket.id);
    });
  });

  httpServer
    .once("error", (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
    });
});
