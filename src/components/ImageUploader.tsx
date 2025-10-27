'use client';

import { useState, useRef } from 'react';
import { Upload, Link as LinkIcon, X, Eye } from 'lucide-react';
import Image from 'next/image';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  required?: boolean;
}

export default function ImageUploader({ value, onChange, required = false }: ImageUploaderProps) {
  const [uploadMethod, setUploadMethod] = useState<'url' | 'file'>('url');
  const [showPreview, setShowPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Create a local URL for the uploaded file
      const fileUrl = URL.createObjectURL(file);
      onChange(fileUrl);
    }
  };

  const handleUrlChange = (url: string) => {
    onChange(url);
  };

  const clearImage = () => {
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <label className="block text-sm font-medium text-gray-700">
          Image *
        </label>
        <div className="flex border border-gray-300 rounded-md overflow-hidden">
          <button
            type="button"
            onClick={() => setUploadMethod('url')}
            className={`px-3 py-1 text-xs font-medium ${
              uploadMethod === 'url'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <LinkIcon className="h-3 w-3 inline mr-1" />
            URL
          </button>
          <button
            type="button"
            onClick={() => setUploadMethod('file')}
            className={`px-3 py-1 text-xs font-medium ${
              uploadMethod === 'file'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Upload className="h-3 w-3 inline mr-1" />
            Upload
          </button>
        </div>
      </div>

      {uploadMethod === 'url' && (
        <div className="space-y-2">
          <input
            type="url"
            value={value}
            onChange={(e) => handleUrlChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
            placeholder="https://images.unsplash.com/... or paste any image URL"
            required={required}
          />
          <p className="text-xs text-gray-500">
            Enter a direct image URL (JPG, PNG, WebP, etc.)
          </p>
        </div>
      )}

      {uploadMethod === 'file' && (
        <div className="space-y-2">
          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileUpload}
            accept="image/*"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
            required={required && !value}
          />
          <p className="text-xs text-gray-500">
            Upload an image file from your computer (JPG, PNG, WebP, etc.)
          </p>
        </div>
      )}

      {/* Image Preview and Actions */}
      {value && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Current Image:</span>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="text-primary-600 hover:text-primary-700 text-sm flex items-center space-x-1"
              >
                <Eye className="h-4 w-4" />
                <span>{showPreview ? 'Hide' : 'Preview'}</span>
              </button>
              <button
                type="button"
                onClick={clearImage}
                className="text-red-600 hover:text-red-700 text-sm flex items-center space-x-1"
              >
                <X className="h-4 w-4" />
                <span>Remove</span>
              </button>
            </div>
          </div>

          {/* Image URL Display */}
          <div className="p-2 bg-gray-50 rounded border text-xs text-gray-600 break-all">
            {value.length > 60 ? `${value.substring(0, 60)}...` : value}
          </div>

          {/* Preview */}
          {showPreview && (
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="flex justify-center">
                <div className="relative w-32 h-32">
                  <Image
                    src={value}
                    alt="Preview"
                    fill
                    className="object-cover rounded-lg"
                    onError={() => {
                      // Handle image load error
                      console.error('Failed to load image:', value);
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Suggested Image Sources */}
      <div className="text-xs text-gray-500 space-y-1">
        <p className="font-medium">💡 Suggested image sources:</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>
            <a 
              href="https://unsplash.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700 underline"
            >
              Unsplash.com
            </a> - Free high-quality photos
          </li>
          <li>
            <a 
              href="https://images.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700 underline"
            >
              Google Images
            </a> - Right-click → "Copy image address"
          </li>
          <li>Product manufacturer websites</li>
          <li>Upload your own product photos</li>
        </ul>
      </div>
    </div>
  );
}