import { isAudioCompleted, isAudioFailed, isAudioGenerating } from "@/lib/utils";
import { AudioGeneration } from "@/store/musicStore";
import { Box, Flex, Grid, Skeleton, Text } from "@radix-ui/themes";
import { Ellipsis, Frown, ThumbsDown, ThumbsUp } from "lucide-react";
import NotificationDot from "../notifications/notification-dot";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import Image from "next/image";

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

const FailedAudioDetail = ({ gridWidth, placement = 'default' }: { gridWidth: string, placement?: string}) => {
  if (placement=== 'default'){
    return <SkeletonGeneration />
  };

  return (
    <Grid
      columns={`${gridWidth} 1fr`}
      align="center"
      className="p-2 gap-4"
    >
      <Box width={gridWidth} height={gridWidth} className="bg-yellow-600 rounded-md relative content-center">
        <Frown className="w-full" />
      </Box>
      <Flex>
        <Text>
          Your prompt does not seem to be valid. Please try again.
        </Text>
      </Flex>
    </Grid>
  )
}

export const AudioDetail = ({ item, placement = 'default'}: { item: AudioGeneration, placement?: string}) => {
  const itemStatus = item.status;
  let gridWidth = '64px';

  if(placement === 'popup'){
    gridWidth = '32px';
  }

  if(isAudioFailed(itemStatus)){
    return (
      <FailedAudioDetail gridWidth={gridWidth} placement={placement} />
    )
  }

  return (
    <Grid
      columns={`${gridWidth} 1fr`}
      align="center"
      className="p-2 gap-4"
    >
      <Box width={gridWidth} height={gridWidth} className="bg-zinc-800 rounded-md relative">
        {
          isAudioGenerating(itemStatus) && (
            <>
              <NotificationDot />
              <Image
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?&auto=format&fit=crop&w=400&q=80"
                fill
                alt="Image"
                className="rounded-lg"
              />
            </>
          )
        }
        {
          isAudioCompleted(itemStatus) && item.audio_files && item.audio_files.length > 0 && (
            <Image
              src={item.audio_files[0].photo_url}
              alt={item.prompt}
              style={{ objectFit: 'cover' }}
              fill
              className="rounded-lg"
            />
          )
        }
        {
          isAudioFailed(itemStatus) && (
            <Frown />
          )
        }
      </Box>
      <Flex justify="between">
        <Flex direction="column" gap="1">
          <Text weight="bold" trim="start" className="truncate max-w-48">
            {item.name}
          </Text>
          {
            isAudioGenerating(itemStatus) && (
              <Text className="text-gray-200 text-sm truncate max-w-32">Generating...</Text>
            )
          }
          {
            isAudioCompleted(itemStatus) && (
              <Text className="text-gray-200 text-sm truncate max-w-32">{item.prompt}</Text>
            )
          }
        </Flex>
        <Box className="justify-items-end z-10">
          <div className="hidden items-center gap-1 group-hover:flex">
            <Button variant="ghost" size="icon" className="h-7 w-7 cursor-pointer hover:bg-transparent hover:text-white"><ThumbsUp className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-transparent hover:text-white"><ThumbsDown className="h-4 w-4 text-gray-400" /></Button>
            {
              item.audio_files && item.audio_files?.length > 0 && (
                <Badge variant="outline" color="gray" className="text-white">
                  {item.audio_files.map((file) => file.version)[0]}
                </Badge>
              )
            }
            <Ellipsis color="gray" />
          </div>
        </Box>
      </Flex>
    </Grid>
  );
}
