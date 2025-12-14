"use client";

import { Box, Flex, Section, TextArea } from "@radix-ui/themes";
import { ArrowRight, AudioLines, ChevronDown, LoaderCircle, Paperclip, Plus, SlidersHorizontal } from "lucide-react";
import { Button } from "../ui/button";
import { useEffect, useRef, useState } from "react";
import { useAudioGenerationStore, AudioGeneration } from "@/store/musicStore";
import { socket } from "@/socket";
import { useUserStore } from "@/store/userStore";
import { motion } from "framer-motion";

export default function CreateMusic() {
  const [isLoading, setIsLoading] = useState(false);
  const addGeneration = useAudioGenerationStore((state) => state.addGeneration);
  const user = useUserStore((state) => state.user);
  const currentUserId = useUserStore((state) => state.current_user_id);
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    socket.connect();
  }, []);

  const handleSubmit = (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    const formData = new FormData(evt.currentTarget);
    const songDescription = (formData.get("song_description") as string) || "";

    if (!songDescription.trim()) return;
    if(user && user?.remaining_credits <= 0){
      console.log("User is out of credits")
      alert("User is out of credits");
      evt.currentTarget.reset();
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const tempId = crypto.randomUUID();
    const newGeneration: AudioGeneration = {
      id: tempId,
      name: `Creating ${songDescription}`,
      prompt: songDescription,
      status: "pending",
      progress: 0,
      user_id: currentUserId || "default",
    };
    addGeneration(newGeneration);

    try {
      socket.emit("generate-audio", { tempId, songDescription, currentUserId });
      evt.currentTarget.reset();
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 3000);
    }
  };

  const handleInput = () => {
    const el = textareaRef.current
    if (el) {
      el.style.height = "auto" // reset
      el.style.height = el.scrollHeight + "px" // set height based on content
    }
  }

  return (
    <Section className="flex justify-center my-12 md:my-24 lg:my-52">
      <Box className="relative p-1 shadow-xl rounded-4xl">
        {/* Smooth looping linear gradient border */}
        <motion.div
          className="absolute inset-0 rounded-4xl animated-border"
          initial={{ backgroundPosition: "300% 50%" }}
          animate={{ backgroundPosition: "0% 50%"}}
          transition={{
            duration: 5,
            ease: "linear",
            repeat: Infinity,
          }}
          whileHover={{
            transition: {
              duration: 2.5,
              ease: "linear",
              repeat: Infinity,
            },
          }}
        />

        <Box as="div"
          className="p-3 relative z-10 w-full min-w-2xl max-w-3xl bg-zinc-800 shadow-xl rounded-4xl"
        >
          <form onSubmit={handleSubmit}>
            <fieldset disabled={isLoading} className="group">
              <TextArea
                placeholder="Describe your song"
                name="song_description"
                onInput={handleInput}
                ref={textareaRef}
                className="textarea-wrapper"
              />
              <Flex direction="row" justify="between">
                <Flex direction="row" className="gap-2">
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Paperclip />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <SlidersHorizontal />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <AudioLines />
                  </Button>
                  <Button variant="outline" className="rounded-full">
                    <Plus /> Lyrics
                  </Button>
                </Flex>
                <Box className="align-top">
                  <Button variant="outline" className="rounded-full mr-2 mt-0">
                    Tools <ChevronDown />
                  </Button>
                  <Button
                    type="submit"
                    variant="outline"
                    size="icon"
                    className="rounded-full group-disabled:bg-gray-400"
                    disabled={isLoading}
                  >
                    {isLoading ? <LoaderCircle className="animate-spin" /> : <ArrowRight />}
                  </Button>
                </Box>
              </Flex>
            </fieldset>
          </form>
        </Box>
      </Box>
    </Section>
  );
}
