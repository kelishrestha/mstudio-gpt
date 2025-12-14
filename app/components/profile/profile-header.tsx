"use client";

import { ChevronRight, Info, SettingsIcon } from "lucide-react"

import { Popover, PopoverContent, PopoverTrigger } from "../../../components/ui/popover"
import { Box, Flex, Text, Tooltip } from "@radix-ui/themes"
import Link from "next/link"
import MusicGenerationsList from "../../../components/music-list/music-generations-list"
import { useAudioGenerationStore } from "@/store/musicStore"
import { useUserStore } from "@/store/userStore";
import IconButton from "@/components/user/icon-button";
import InsuficientCredits from "./insufficient_credits";

export function ProfileHeader() {
  const generations = useAudioGenerationStore((state) => state.generations);
  const user = useUserStore((state) => state.user);
  const initial = user?.name?.charAt(0) || 'J';

  return (
    <Flex direction="row-reverse" className="fixed right-0 m-3">
      <Popover>
        <PopoverTrigger asChild>
          <IconButton iconType="notification" notificationCount={2} initial={initial} className="text-white" />
        </PopoverTrigger>
        <PopoverContent className="min-w-sm rounded-xl shadow-2xl shadow-black border-zinc-800 bg-zinc-900 text-gray-200">
          {/* Popover Content */}
          <Flex direction="column" className="gap-[7px]">
            {/* Profile details */}
            <Flex direction="row" gap="3" justify="between" className="p-2" align="center">
              <IconButton initial={initial} size="icon-lg" className="bg-zinc-900 hover:bg-zinc-900 hover:text-white" />
              <Box className="justify-items-start min-w-56">
                <Text as="div" size="2" weight="bold">
                  { user?.name }
                </Text>
                <Text as="div" size="2" className="text-zinc-400">
                  { user?.username }
                </Text>
              </Box>
              <Box className="justify-items-end">
                <SettingsIcon color="gray" />
              </Box>
            </Flex>
            {/* Profile details ends */}
            {/* Credits stats */}
            <Box as="div" className="border rounded-md bg-zinc-800 border-zinc-800 mb-4 text-sm">
              <Flex direction="row" justify="between" className="m-3 px-1">
                <Text className="text-gray-200 font-semibold flex gap-1" align="center">
                  { user?.remaining_credits }/{ user?.total_credits } credits
                  <Tooltip content="Your credits are used based on the creation of songs" className="z-50" side="bottom">
                    <Info className="text-zinc-400 h-4 w-4 cursor-pointer" />
                  </Tooltip>
                </Text>
                <Link href="/#" className="text-zinc-400">
                  <Flex direction="row" gap="3" align="center">
                    TopUp
                    <ChevronRight className="h-4 w-4"/>
                  </Flex>
                </Link>
              </Flex>
            </Box>
            {/* Credits stats ends */}
            <hr className="border-zinc-800" />
            <InsuficientCredits credits={user?.remaining_credits || 0} />
            {/* Generated music list */}
            <MusicGenerationsList list={generations} placement="popup" />
            {/* Generated music list ends */}
          </Flex>
          {/* Popover content ends */}
        </PopoverContent>
      </Popover>
    </Flex>
  )
}
