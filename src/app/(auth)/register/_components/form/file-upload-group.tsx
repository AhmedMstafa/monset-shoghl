'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Plus, X, Loader2 } from 'lucide-react';
import { uploadToCloudinary } from '@/lib/cloudinary';

interface FileUploadGroupProps {
  label: string;
  onUrlsChange: (urls: string[]) => void;
}

export default function FileUploadGroup({
  label,
  onUrlsChange,
}: FileUploadGroupProps) {
  const [filesData, setFilesData] = useState<
    { name: string; url: string; uploading: boolean }[]
  >([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const readyUrls = filesData
      .filter((f) => f.url && !f.uploading)
      .map((f) => f.url);
    onUrlsChange(readyUrls);
  }, [filesData]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      const newEntries = selectedFiles.map((f) => ({
        name: f.name,
        url: '',
        uploading: true,
      }));
      setFilesData((prev) => [...prev, ...newEntries]);

      for (const file of selectedFiles) {
        const url = await uploadToCloudinary(file);
        setFilesData((prev) =>
          prev.map((item) =>
            item.name === file.name
              ? { ...item, url: url || '', uploading: false }
              : item,
          ),
        );
      }
      e.target.value = '';
    }
  };

  const removeFile = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setFilesData((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="w-full flex flex-col gap-3 text-right" dir="rtl">
      <label className="text-sm font-bold text-[#37383B] pr-1">{label}</label>

      <div
        onClick={() => fileInputRef.current?.click()}
        className="border border-[#E1E7EA] bg-[#F8FAFC] rounded-[20px] p-4 flex items-center cursor-pointer h-20 shadow-sm hover:bg-slate-50 transition-all"
      >
        <div className="border-2 border-[#26aba4] rounded-full px-5 py-1.5 flex items-center gap-2 text-[#26aba4] font-bold bg-white">
          <Plus size={18} strokeWidth={3} />
          <span className="text-sm">تحميل الملفات</span>
        </div>
        <input
          type="file"
          multiple
          className="hidden"
          ref={fileInputRef}
          onChange={handleFileChange}
        />
      </div>

      <div className="flex flex-wrap gap-2 mt-1">
        {filesData.map((file, index) => (
          <div
            key={`${file.name}-${index}`}
            className="flex items-center gap-2 border border-[#E1E7EA] rounded-xl px-4 py-2 bg-white text-xs text-[#475569] shadow-sm animate-in fade-in"
          >
            {file.uploading ? (
              <Loader2 size={14} className="animate-spin text-[#26aba4]" />
            ) : (
              <button
                type="button"
                onClick={(e) => removeFile(e, index)}
                className="hover:text-red-500 transition-colors"
              >
                <X size={14} />
              </button>
            )}
            <span className="truncate max-w-[120px]">{file.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
