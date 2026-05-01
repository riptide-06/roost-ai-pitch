// NOTE TO TEAM: Drop the actual sleeping-dragon PNG/GIF at /public/dragon.png
// (or pass a custom `src` prop). Until then, this component renders a soft
// dotted-border placeholder so the layout still feels right.

import { useState } from 'react';
import type { CSSProperties } from 'react';

type DragonImageProps = {
  src?: string;
  alt?: string;
  size?: number | string;
  className?: string;
  style?: CSSProperties;
  rounded?: boolean;
};

export function DragonImage({
  src = '/dragon.png',
  alt = 'SnapDragon, the sleeping budgeting dragon',
  size = 360,
  className = '',
  style,
  rounded = true,
}: DragonImageProps) {
  const [errored, setErrored] = useState(false);

  const dim = typeof size === 'number' ? `${size}px` : size;

  if (errored) {
    return (
      <div
        className={`asset-placeholder ${className}`}
        style={{
          width: dim,
          height: dim,
          borderRadius: rounded ? 24 : 0,
          ...style,
        }}
        aria-label={alt}
        role="img"
      >
        snapdragon.png
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setErrored(true)}
      style={{
        width: dim,
        height: dim,
        objectFit: 'contain',
        display: 'block',
        ...style,
      }}
      draggable={false}
    />
  );
}

export default DragonImage;
