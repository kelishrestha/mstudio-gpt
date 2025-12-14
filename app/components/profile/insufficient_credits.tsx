import { Grid } from "@radix-ui/themes";
import { TriangleAlert } from "lucide-react";
import { useState } from "react";
import { X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export default function InsuficientCredits({ credits }: { credits: number}){
  const [isOpen, setIsOpen] = useState(true); // State to control visibility
  if (!isOpen) {
    return null;
  }
  if ( credits > 0) return;

  return (
    <Grid>
      <Alert className="bg-[rgba(216,156,58,0.08)] border-0">
        <AlertTitle className="text-yellow-600 flex flex-column gap-1 align-middle">
          <TriangleAlert className="h-4 w-4" />
          Insufficient credits
        </AlertTitle>
        <AlertDescription className="text-gray-300 flex flex-column justify-between align-middle">
          <span className="pt-1.5">
            Your credit balance: {credits}
          </span>
          <Button variant="outline" size="sm" className="bg-zinc-800 border-gray-500">Topup</Button>
        </AlertDescription>
        <Button
          variant="ghost"
          size="icon-sm"
          className="absolute -top-4 -right-4 hover:bg-zinc-800 rounded-full bg-zinc-800 hover:cursor-pointer text-neutral-600 hover:text-gray-300" // Position close button
          onClick={() => setIsOpen(false)} // Set state to false on click
        >
          <X className="h-4 w-4" />
        </Button>
      </Alert>
    </Grid>
  )
}
