import Image from 'next/image';
import s from '@/components/lavender.module.css';

/**
 * Fills its positioned parent. Unlike <Photo>, no colour grade is applied, so the
 * photos stay bright on the light home page. `src` comes from findImage(slot).
 */
export default function HomeImg({
  src,
  alt,
  sizes,
  position,
  eager = false,
}: {
  src: string | null;
  alt: string;
  sizes: string;
  position?: string;
  eager?: boolean;
}) {
  if (!src) return <div className={s.imgEmpty} role="img" aria-label={alt} />;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      className={s.img}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
