import React from "react";
import Image from "next/image";

interface AvatarProps {
  name: string;
  imageUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl'; // Improved predefined sizes
}

export const Avatar: React.FC<AvatarProps> = ({
  name,
  imageUrl,
  size = 'md',
}) => {
  const initials = name
    .split(" ")
    .map(word => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // Mapped sizes to pixel values
  const sizeMap = {
    sm: 32,
    md: 48,
    lg: 64,
    xl: 96,
  };
  const sizeValue = sizeMap[size];

  // Size classes using Tailwind
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-lg',
    xl: 'w-24 h-24 text-xl',
  };

  return (
    <div
      className={`rounded-full bg-indigo-600 text-white font-semibold flex items-center justify-center overflow-hidden select-none ${sizeClasses[size]}`}
      title={name}
    >
      {imageUrl ? (
        <Image // Correct use of next/image
          src={imageUrl}
          alt={name}
          width={sizeValue}
          height={sizeValue}
          className="object-cover rounded-full"
        />
      ) : (
        initials
      )}
    </div>
  );
};
