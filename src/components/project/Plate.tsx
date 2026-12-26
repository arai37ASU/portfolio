import Image from "next/image";
import type { ProjectImage } from "@content/projects";
import { withBase } from "@/lib/path";

type PlateProps = {
  image: ProjectImage;
  sizes: string;
  className?: string;
  slug?: string; // carries this image across pages when set
  priority?: boolean;
  animated?: boolean;
};

export function Plate({ image, sizes, className = "", slug, priority, animated = true }: PlateProps) {
  return (
    <div
      className={`plate ${className}`}
      data-plate={animated ? "" : undefined}
      style={slug ? { viewTransitionName: `plate-${slug}` } : undefined}
    >
      <Image src={withBase(image.src)} alt={image.alt} width={image.width} height={image.height} sizes={sizes} priority={priority} />
    </div>
  );
}
