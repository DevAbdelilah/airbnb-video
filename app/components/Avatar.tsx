"use client";

import Image from "next/image";

interface AvatarPrps {
  src: string | null | undefined;
}

const Avatar: React.FC<AvatarPrps> = ({ src }) => {
  return (
    <Image
      alt="Logo"
      className="rounded-full"
      height="30"
      width="30"
      src={src || "/images/placeholder.jpg"}
    />
  );
};

export default Avatar;
