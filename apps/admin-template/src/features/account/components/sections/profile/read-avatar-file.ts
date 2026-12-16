const MAX_FILE_BYTES = 10_485_760;
const AVATAR_SIZE_PX = 256;
const AVATAR_QUALITY = 0.85;
/** Divides the cropped-off length between the two sides, which centers the square. */
const CROPPED_SIDES = 2;

/** A file the user picked cannot become an avatar; the message is shown to them. */
export class AvatarFileError extends Error {}

async function decode(file: File): Promise<ImageBitmap> {
  try {
    return await createImageBitmap(file);
  } catch (error) {
    throw new AvatarFileError('This file is not an image we can read.', { cause: error });
  }
}

function toDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Reading the resized avatar returned no data URL.'));
      }
    });
    reader.addEventListener('error', () => reject(new Error('Reading the resized avatar failed.', { cause: reader.error })));
    reader.readAsDataURL(blob);
  });
}

/** Crops the picture to a centered square and scales it down, as a JPEG data URL small enough to store. */
export async function readAvatarFile(file: File): Promise<string> {
  if (file.size > MAX_FILE_BYTES) {
    throw new AvatarFileError('Choose a picture up to 10MB.');
  }
  const bitmap = await decode(file);
  try {
    const canvas = new OffscreenCanvas(AVATAR_SIZE_PX, AVATAR_SIZE_PX);
    const context = canvas.getContext('2d');
    if (context === null) {
      throw new Error('The browser gave no 2D context to resize the avatar.');
    }
    const side = Math.min(bitmap.width, bitmap.height);
    // JPEG has no transparency; without a fill a transparent picture turns black.
    context.fillStyle = 'white';
    context.fillRect(0, 0, AVATAR_SIZE_PX, AVATAR_SIZE_PX);
    context.drawImage(
      bitmap,
      (bitmap.width - side) / CROPPED_SIDES, (bitmap.height - side) / CROPPED_SIDES, side, side,
      0, 0, AVATAR_SIZE_PX, AVATAR_SIZE_PX,
    );
    return await toDataUrl(await canvas.convertToBlob({ type: 'image/jpeg', quality: AVATAR_QUALITY }));
  } finally {
    bitmap.close();
  }
}
