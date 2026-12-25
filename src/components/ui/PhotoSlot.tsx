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
    <div className={`relative overflow-hidden bg-charcoal ${className}`}>
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          className="drift-y object-cover grayscale"
        />
      ) : (
        <>
          <Image
            src="/stills/portrait-room.webp"
            alt=""
            fill
            sizes={sizes}
            className="drift-y object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/85 via-transparent" />
          <p className="absolute inset-x-6 bottom-6 text-sm leading-snug text-offwhite">
            {label}
          </p>
        </>
      )}
    </div>
  );
}
