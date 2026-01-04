import CryptoJS from 'crypto-js';

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const apiKey = import.meta.env.VITE_CLOUDINARY_API_KEY;
const apiSecret = import.meta.env.VITE_CLOUDINARY_API_SECRET;

export const uploadToCloudinary = async (file) => {
    if (!file) throw new Error("No file provided");

    const timestamp = Math.round((new Date()).getTime() / 1000);

    // Parameters to sign
    const paramsToSign = `timestamp=${timestamp}${apiSecret}`;

    // Generate signature
    const signature = CryptoJS.SHA1(paramsToSign).toString();

    const formData = new FormData();
    formData.append('file', file);
    formData.append('api_key', apiKey);
    formData.append('timestamp', timestamp);
    formData.append('signature', signature);

    // Determine resource type (image or video)
    const resourceType = file.type.startsWith('video/') ? 'video' : 'image';

    try {
        const response = await fetch(
            `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`,
            {
                method: 'POST',
                body: formData,
            }
        );

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error.message || 'Upload failed');
        }

        const data = await response.json();
        return data.secure_url;
    } catch (error) {
        console.error('Cloudinary upload error:', error);
        throw error;
    }
};
