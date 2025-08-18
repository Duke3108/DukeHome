import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const generateDefaultAvatar = (name) => {
  return `https://ui-avatars.com/api/?name=${name}&background=random&rounded=true&bold=true`;
}
