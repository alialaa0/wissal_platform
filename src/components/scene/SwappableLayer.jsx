import { useEffect, useState } from 'react';

/**
 * Renders the transparent PNG at `src` if it exists in /public/images,
 * otherwise renders the layered SVG fallback passed as children.
 */
export default function SwappableLayer({ src, alt = '', children }) {
  const [hasPng, setHasPng] = useState(false);

  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.onload = () => alive && img.naturalWidth > 0 && setHasPng(true);
    img.src = src;
    return () => {
      alive = false;
    };
  }, [src]);

  if (hasPng) {
    return <img src={src} alt={alt} draggable={false} className="block h-full w-full select-none object-contain" />;
  }
  return children;
}
