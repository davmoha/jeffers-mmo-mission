import { useState } from "react";

interface FramedImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
}

export function FramedImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  eager = false,
}: FramedImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`image-shell ${className}`}>
      {!loaded && <div className="absolute inset-0 animate-pulse bg-sand" aria-hidden="true" />}
      <img
        src={src}
        alt={alt}
        width={800}
        height={800}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover ${loaded ? "opacity-100" : "opacity-0"} ${imageClassName}`}
      />
    </div>
  );
}
