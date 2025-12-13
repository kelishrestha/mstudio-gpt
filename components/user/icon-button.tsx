import * as React from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface IconButtonProps
  extends React.ComponentProps<typeof Button> {
  iconType?: "default" | "notification"
  notificationCount?: number
  initial: string
}

const SIZE_MAP = {
  "icon-sm": { outer: 32, border: 2 },
  "icon-md": { outer: 40, border: 2 },
  "icon-lg": { outer: 48, border: 3 },
} as const

export default function IconButton({
  iconType = "default",
  notificationCount = 0,
  className,
  size = "icon-sm",
  initial = "J",
  ...props
}: IconButtonProps) {
  const { outer, border } =
    SIZE_MAP[size as keyof typeof SIZE_MAP] ?? SIZE_MAP["icon-sm"]

  const inner = outer - border * 2

  return (
    <div
      style={{
        width: outer,
        height: outer,
        padding: border,
      }}
      className={cn(
        "relative inline-flex rounded-full box-border",
        "bg-[linear-gradient(312.58deg,rgba(200,0,255,1.5)_17.25%,rgba(255,44,155,1.5)_37.17%,rgba(255,123,0,1.5)_62.95%,rgba(255,133,4,1.5)_75.03%,rgba(255,211,99,1.5)_82.54%)]",
        "[background-clip:padding-box,border-box]",
        "[background-origin:padding-box,border-box]"
      )}
    >
      <Button
        variant="ghost"
        size={size}
        style={{
          width: inner,
          height: inner,
        }}
        className={cn(
          "relative rounded-full p-0 border-0 bg-background",
          "hover:bg-transparent hover:shadow-none",
          className
        )}
        {...props}
      >
        <span className="pointer-events-none select-none">
          {initial}
        </span>

        {iconType === "notification" && notificationCount > 0 && (
          <span
            className={cn(
              "absolute -top-1 -right-1 z-10",
              "rounded-full h-4 min-w-4 px-1",
              "flex items-center justify-center",
              "text-[10px] leading-none",
              "bg-green-300 text-black"
            )}
          >
            {notificationCount}
          </span>
        )}
      </Button>
    </div>
  )
}
