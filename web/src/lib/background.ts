import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

const MAX_WIDTH = 1600;

export async function background(photo: ImageMetadata): Promise<string> {
  const { src } = await getImage({
    src: photo,
    width: Math.min(photo.width, MAX_WIDTH),
    format: 'webp',
    quality: 70,
  });
  return `background-image: url("${src}")`;
}
