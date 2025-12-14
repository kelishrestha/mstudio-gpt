import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Command, SearchIcon } from "lucide-react"

export function SearchPopover() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" className="rounded-2xl w-36 justify-between">
          <SearchIcon /> Search
          <span className="text-gray-700 flex flex-row align-middle">
            <Command />K
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 bg-zinc-800 border-zinc-700 text-white" side="right">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="leading-none font-medium">Dimensions</h4>
            <p className="text-muted-foreground text-sm">
              Set the dimensions for the layer.
            </p>
          </div>
          <div className="grid gap-2">
            Content
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}
