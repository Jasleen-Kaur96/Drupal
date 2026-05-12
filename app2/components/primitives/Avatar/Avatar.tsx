import {
  AvatarFallback,
  AvatarImage,
  Avatar as ShadcnAvatar,
} from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export interface AvatarProps {
  src?: string;
  name: string;
  className?: string;
}

export const Avatar = ({ src, name, className }: AvatarProps) => {
  if (src) {
    return (
      <ShadcnAvatar className={cn("mb-4 size-16", className)}>
        <AvatarImage src={src} alt={name} />
        <AvatarFallback>{name?.charAt(0)}</AvatarFallback>
      </ShadcnAvatar>
    );
  }
  return (
    <ShadcnAvatar className={cn("mb-4 size-16", className)}>
      <AvatarFallback>{name?.charAt(0)}</AvatarFallback>
    </ShadcnAvatar>
  );
};
