import { logger } from './logger';

const CLOUD_NAME = 'dkch4ilxx';
const UPLOAD_PRESET = 'imdf2pqz';

export const uploadToCloudinary = async (
  file: File,
): Promise<string | null> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  const cloudName = CLOUD_NAME;

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      { method: 'POST', body: formData },
    );
    if (!response.ok) return null;
    const data = await response.json();
    return data.secure_url;
  } catch (error) {
    logger.error('Cloudinary Error:', error);
    return null;
  }
};
