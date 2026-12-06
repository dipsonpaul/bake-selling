import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  priority?: boolean;
  size?: number;
};

export function BrandLogo({
  className,
  priority = false,
  size = 44,
}: BrandLogoProps) {
  return (
    <Image
      src="/brand/kcym-official-mark.jpg"
      alt="KCYM Sacred Heart Church Vaduthala logo"
      width={size}
      height={size}
      priority={priority}
      className={cn("rounded-full object-cover shadow-sm", className)}
    />
  );
}
