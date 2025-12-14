import { Box, Grid } from "@radix-ui/themes";
import { AudioGeneration } from "@/store/musicStore";
import { AudioDetail } from "./audio-detail";
import { isAudioGenerating, isAudioPending } from "@/lib/utils";

export default function MusicGenerationsList({ list, placement = 'default'}: {list?: AudioGeneration[], placement?: string}) {
  if (!list || list.length <= 0){
    return (
      <Box className="w-full p-3">
        <p className="text-zinc-400 text-xs text-center">
          Try creating new music using MusicGPT. Once you&apos;ve created new music, it will appear here.
          Each song costs 100 credits.
        </p>
      </Box>
    )
  }

  let fromColor = '#16191C'; // zinc-900
  let toColor = '#1D2125'; // zinc-800

  if(placement === 'popup'){
    fromColor = '#3f3f46'; // zinc-700
    toColor = '#52525c'; // zinc-600
  }
  return (
    <Grid>
      {list.map((musicItem) => (
        <Box key={musicItem.id} className="group rounded-md hover:bg-zinc-700 p-2"
          style={
            isAudioGenerating(musicItem.status) || isAudioPending(musicItem.status) ?
              {
                backgroundImage: `linear-gradient(to right, ${fromColor}, ${toColor}, ${fromColor})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: `${musicItem.progress || 0}% 100%`,
                transition: 'background-size 0.5s ease-in-out'
              }
              : {}
          }
        >
          <AudioDetail key={musicItem.id} item={musicItem} placement={placement} />
        </Box>
      ))}
    </Grid>
  )
}
