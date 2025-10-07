'use client';

import { useState } from 'react';

interface ImageUploadProps {
  onUploadSuccess?: (url: string) => void;
}

export default function ImageUpload({ onUploadSuccess }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Validate file size (max 4.5MB for Vercel Blob)
    if (file.size > 4.5 * 1024 * 1024) {
      setError('File size must be less than 4.5MB');
      return;
    }

    setIsUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const data = await response.json();
      setUploadedUrl(data.url);
      onUploadSuccess?.(data.url);
    } catch (err) {
      setError('Failed to upload image. Please try again.');
      console.error('Upload error:', err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">Upload Image</h3>
      
      <div className="space-y-4">
        <label className="block">
          <span className="sr-only">Choose image</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            disabled={isUploading}
            className="block w-full text-sm text-gray-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-md file:border-0
              file:text-sm file:font-medium
              file:bg-[#0070f3] file:text-white
              hover:file:bg-[#0051cc]
              file:cursor-pointer file:transition-colors
              disabled:opacity-50 disabled:cursor-not-allowed"
          />
        </label>

        {isUploading && (
          <div className="flex items-center justify-center py-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0070f3]"></div>
            <span className="ml-3 text-gray-600">Uploading...</span>
          </div>
        )}

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {uploadedUrl && (
          <div className="space-y-2">
            <p className="text-sm text-green-600 font-medium">✓ Upload successful!</p>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-gray-200">
              <img
                src={uploadedUrl}
                alt="Uploaded"
                className="object-cover w-full h-full"
              />
            </div>
            <p className="text-xs text-gray-500 break-all">URL: {uploadedUrl}</p>
          </div>
        )}
      </div>
    </div>
  );
}