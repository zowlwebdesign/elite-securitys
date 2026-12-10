export function buildWebpSrcSet(src: string, fullWidth?: number): string | undefined {
  if (!src.endsWith(".webp") || !fullWidth) return undefined;
  const smallSrc = src.replace(/\.webp$/, "-480.webp");
  if (fullWidth <= 480) return `${src} ${fullWidth}w`;
  return `${smallSrc} 480w, ${src} ${fullWidth}w`;
}
