import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getSubjectColor(subject: string): string {
  const colors: Record<string, string> = {
    Math: "#FFD700",
    Science: "#7FFFD4",
    English: "#FFB6C1",
    History: "#D3D3D3",
    Economics: "#B0E0E6",
    Coding: "#E6E6FA",
    Language: "#F5DEB3",
    // Add more subjects as needed
  };
  return colors[subject] || "#E0E0E0";
}

