"use client"

import CreateMusic from "@/components/forms/create-music";
import RecentGenerations from "@/components/music-list/recent-generations";
import { isAudioCompleted, isAudioGenerating } from "@/lib/utils";
import { socket } from "@/socket";
import { AudioGeneration, useAudioGenerationStore } from "@/store/musicStore";
import { useUserStore } from "@/store/userStore";
import { Section } from "@radix-ui/themes";
import { useEffect, useState } from "react";

type GenerationResponse = {
  tempId: string;
  status: AudioGeneration['status'];
  progress: number;
  name?: string;
  data?: AudioGeneration;
  currentUserId: string;
}

export default function Home() {
  const updateGeneration = useAudioGenerationStore((state) => state.updateGeneration);
  const setUserGenerations = useUserStore((state) => state.setUserGenerations);
  const [_isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (socket.connected) {
      onConnect();
    }

    function onConnect() {
      setIsConnected(true);
      socket.on('GENERATION_PROGRESS', (payload: GenerationResponse) => {
        const { tempId, name, status, progress, data, currentUserId } = payload as GenerationResponse;
        if(!isAudioCompleted(status)){
          const updateData = isAudioGenerating(status) && data ? { ...data, id: tempId, name, status, progress, currentUserId } : { status, progress };
          updateGeneration(tempId, updateData);
        }
      });

      socket.on('GENERATION_COMPLETE', (payload: GenerationResponse) => {
        const { tempId, name, status, progress, data, currentUserId } = payload as GenerationResponse;
        if (isAudioCompleted(status) && data) {
          const updateData = { ...data, id: tempId, name: name || '', status, progress, currentUserId };
          updateGeneration(tempId, updateData);
          setUserGenerations(updateData);
        } else {
          const updateData = { status, progress };
          updateGeneration(tempId, updateData);
        }
      });

      socket.on('GENERATION_FAILED', (payload: GenerationResponse) => {
        const { tempId, status, progress } = payload as GenerationResponse;
        const updateData = { status, progress };
        updateGeneration(tempId, updateData);
      })
    }

    function onDisconnect() {
      setIsConnected(false);
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    return () => {
      socket.off("connect", onConnect);
      socket.off('GENERATION_PROGRESS');
      socket.off('GENERATION_COMPLETE');
      socket.off('GENERATION_FAILED');
      socket.off("disconnect", onDisconnect);
    };
  }, [updateGeneration, setUserGenerations]);

  return (
    <Section>
      <CreateMusic />
      <RecentGenerations />
    </Section>
  );
}
