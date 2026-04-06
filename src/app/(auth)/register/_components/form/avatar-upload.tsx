'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Camera, Loader2 } from 'lucide-react';
import { uploadToCloudinary } from '@/lib/cloudinary';

interface AvatarUploadProps {
  initialImage?: string;
  onImageChange: (url: string) => void;
}

export default function AvatarUpload({
  initialImage,
  onImageChange,
}: AvatarUploadProps) {
  const [avatar, setAvatar] = useState<string | undefined>(initialImage);
  const [isUploading, setIsUploading] = useState(false);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      try {
        const url = await uploadToCloudinary(file);
        if (url) {
          setAvatar(url);
          onImageChange(url);
        }
      } catch (err) {
        console.error('Upload Error:', err);
      } finally {
        setIsUploading(false);
      }
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* الأب لازم يكون relative عشان الـ fill يشتغل */}
      <div className="relative w-32 h-32 mb-6">
        <div className="relative w-full h-full rounded-2xl bg-[#f8fafc] border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden transition-all">
          {isUploading ? (
            <Loader2 size={32} className="animate-spin text-[#26aba4]" />
          ) : avatar ? (
            <Image
              src={avatar}
              alt="Avatar"
              fill
              sizes="128px" // لإخفاء تحذير الـ sizes كمان بالمرة
              className="object-cover"
            />
          ) : (
            <Image
              src="/images/user.svg"
              alt="Placeholder"
              width={60}
              height={60}
            />
          )}
        </div>

        <label
          htmlFor="avatar-upload"
          className={`absolute -bottom-2 -right-2 bg-[#26aba4] p-2 rounded-xl cursor-pointer shadow-lg hover:bg-[#1f8e88] transition-colors z-10 ${isUploading ? 'opacity-70 pointer-events-none' : ''}`}
        >
          <Camera size={20} className="text-white" />
          <input
            id="avatar-upload"
            type="file"
            className="hidden"
            accept="image/*"
            onChange={handleImageChange}
          />
        </label>
      </div>
    </div>
  );
}
