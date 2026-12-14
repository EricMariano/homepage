import Image from "next/image";
import portrait from "@/assets/eric-mariano.webp";

interface ProfilePhotoProps {
  alt: string;
  size: number;
  priority?: boolean;
}

export function ProfilePhoto({ alt, size, priority = false }: ProfilePhotoProps) {
  return (
    <span className="profile-photo" style={{ width: size, height: size * 1.25 }}>
      <Image
        src={portrait}
        alt={alt}
        fill
        unoptimized
        priority={priority}
      />
    </span>
  );
}
