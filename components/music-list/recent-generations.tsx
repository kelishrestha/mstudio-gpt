"use client";

import { Flex, Grid, Section, Skeleton, Text } from "@radix-ui/themes";
import { useAudioGenerationStore } from "@/store/musicStore";
import MusicGenerationsList from "./music-generations-list";

const SkeletonGeneration = () => {
  return (
    <Grid columns="64px 1fr" align="center" className="p-2" gap="4" key="skeleton-grid">
      <Skeleton width="64px" height="64px" />
      <Flex direction="column" gap="3">
        <Skeleton width="120px" height="15px" />
        <Skeleton width="220px" height="15px" />
      </Flex>
    </Grid>
  )
}

export default function RecentGenerations() {
  const generations = useAudioGenerationStore((state) => state.generations);

  return (
    <Section className="flex justify-center my-12 md:my-24 lg:my-52">
      <Flex direction="column" className="min-w-[700]">
        <Text className="text-2xl">Recent Generations</Text>
        {generations.length > 0 ? (
          <MusicGenerationsList list={generations} />
        ) : (
          <>
            <Text color="gray" className="mt-2">No music generated yet. Use the form above to create some!</Text>
          </>
        )}
      </Flex>
    </Section>
  )
}
