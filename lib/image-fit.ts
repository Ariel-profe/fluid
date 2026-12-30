import path from 'node:path';
import sharp from 'sharp';

interface FitOptions {
  /** Lado, en rem, del cuadrado cuya superficie debe ocupar cada foto. */
  side: number;
  maxWidth: number;
  maxHeight: number;
}

/**
 * Medidas en rem para que fotos altas y anchas se vean de un tamaño parecido:
 * todas ocupan la misma superficie, sin pasarse del marco.
 */
export async function getOpticalSize(
  image: string,
  { side, maxWidth, maxHeight }: FitOptions
): Promise<{ width: number; height: number }> {
  const file = path.join(process.cwd(), 'public', image);
  const { width = 1, height = 1 } = await sharp(file).metadata();
  const ratio = width / height;
  const fitted = Math.min(side * Math.sqrt(ratio), maxWidth, maxHeight * ratio);
  return {
    width: Number(fitted.toFixed(2)),
    height: Number((fitted / ratio).toFixed(2)),
  };
}
