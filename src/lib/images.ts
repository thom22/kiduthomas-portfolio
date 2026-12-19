import type { ImageMetadata } from 'astro';

// Images live in src/assets so Astro can resize them and convert them to WebP.
// Data files refer to them by file name only (e.g. "brain-tumor.png").
const projectImages = import.meta.glob<{ default: ImageMetadata }>('/src/assets/projects/*', { eager: true });
const experienceImages = import.meta.glob<{ default: ImageMetadata }>('/src/assets/experience/*', { eager: true });

function find(map: Record<string, { default: ImageMetadata }>, dir: string, name?: string | null) {
  if (!name) return undefined;
  const exact = map[`/src/assets/${dir}/${name}`];
  if (exact) return exact.default;
  // Allow names without an extension (e.g. "hopkins").
  const match = Object.entries(map).find(([path]) => path.split('/').pop()?.replace(/\.[^.]+$/, '') === name);
  return match?.[1].default;
}

export const projectImage = (name?: string | null) => find(projectImages, 'projects', name);
export const experienceImage = (name?: string | null) => find(experienceImages, 'experience', name);

/** Photos fill their frame; diagrams are shown whole on a white background. */
export const isPhoto = (name?: string | null) => !!name && /\.(jpe?g)$/i.test(name);

/**
 * Responsive widths for an image: the requested steps that are smaller than the original,
 * plus the original width itself, so high-DPI screens never get an upscaled, blurry copy.
 */
export const sizesFor = (originalWidth: number, steps: number[]) =>
  [...new Set([...steps.filter((w) => w < originalWidth), originalWidth])].sort((a, b) => a - b);
