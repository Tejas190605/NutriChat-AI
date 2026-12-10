"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Utensils } from "lucide-react";
import { clsx } from "clsx";

interface FoodImageProps {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export const FoodImage: React.FC<FoodImageProps> = ({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 400px",
  priority = false,
}) => {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={clsx(
          "flex flex-col items-center justify-center bg-secondary text-muted-foreground",
          className
        )}
        role="img"
        aria-label={alt}
      >
        <Utensils className="h-6 w-6 opacity-55" />
      </div>
    );
  }

  return (
    <div className={clsx("relative overflow-hidden bg-secondary", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        onError={() => setErrored(true)}
      />
    </div>
  );
};
