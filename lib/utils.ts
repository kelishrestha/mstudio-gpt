import { GenerationStatus } from "@/store/musicStore"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function isAudioCompleted(status: GenerationStatus) {
  return status === 'completed';
}

export function isAudioPending(status: GenerationStatus) {
  return status === 'pending';
}

export function isAudioGenerating(status: GenerationStatus) {
  return status === 'generating';
}

export function isAudioFailed(status: GenerationStatus) {
  return status === 'failed';
}
