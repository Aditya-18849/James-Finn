import Image from "next/image";
import type { ImageAsset } from "@/config/site";

/** Shows a photograph, or an honest labelled frame until one is supplied. */
export function PhotoSlot({
  photo,
  label,
  sizes,
  className = "",
}: {
  photo: ImageAsset | null;
  label: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-mist ${className}`}>
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <p className="absolute inset-x-6 bottom-6 text-sm leading-snug text-muted">
          {label}
        </p>
      )}
    </div>
  );
}
