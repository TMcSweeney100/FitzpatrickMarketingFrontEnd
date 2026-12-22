import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo } from "@/content/types";

type Props = { photo: Photo; sizes: string; className?: string; priority?: boolean; children?: ReactNode };

/**
 * The photo once it's added. Until then: `children` (a drawing holding the place) or a grey box
 * naming the shot needed. Either way `check:launch` fails. Size it with an aspect or height class.
 */
export function PhotoSlot({ photo, sizes, className = "", priority, children }: Props) {
  if (!photo.src) {
    return (
      <div data-photo-needed={photo.shot} className={`relative overflow-hidden bg-soft ${className}`}>
        {children ?? <p className="absolute inset-x-0 bottom-0 p-5 text-mute">Photo needed: {photo.shot}</p>}
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} preload={priority} placeholder="blur" className="object-cover" />
    </div>
  );
}
