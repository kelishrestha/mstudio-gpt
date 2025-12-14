import * as React from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface NotificationButtonProps
  extends React.ComponentProps<typeof Button> {
  notificationCount?: number
}

export default function NotificationButton({
  notificationCount = 0,
  className,
  children = "J",
  ...props
}: NotificationButtonProps) {
  return (
    <div
      className={cn(
        "relative inline-flex",
        "w-8 h-8 p-0.5 rounded-full box-border",
        "bg-[linear-gradient(312.58deg,rgba(200,0,255,0.35)_17.25%,rgba(255,44,155,0.35)_37.17%,rgba(255,123,0,0.35)_62.95%,rgba(255,133,4,0.35)_75.03%,rgba(255,211,99,0.35)_82.54%)]"
      )}
    >
      {/* INNER BUTTON */}
      <Button
        variant="ghost"
        size="icon-sm"
        className={cn(
          "relative w-7 h-7 rounded-full p-0",
          "border-0 bg-background",
          className
        )}
        {...props}
      >
        <span className="pointer-events-none select-none">
          {children}
        </span>

        {notificationCount > 0 && (
          <span
            className={cn(
              "absolute -top-1 -right-1 z-10",
              "rounded-full h-4 min-w-4 px-1",
              "flex items-center justify-center",
              "text-[10px] leading-none",
              "bg-green-300 text-white"
            )}
          >
            {notificationCount}
          </span>
        )}
      </Button>
    </div>
  )
}
