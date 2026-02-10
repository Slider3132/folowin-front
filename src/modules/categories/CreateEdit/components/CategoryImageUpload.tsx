import { useState, useRef } from 'react';
import { HiPhotograph, HiX } from 'react-icons/hi';
import { Button } from '$components/ui';
import classNames from 'classnames';

interface CategoryImageUploadProps {
  value?: File | null;
  imageUrl?: string | null;
  onChange: (file: File | null) => void;
  disabled?: boolean;
}

const CategoryImageUpload = ({
  value,
  imageUrl,
  onChange,
  disabled = false,
}: CategoryImageUploadProps) => {
  const [preview, setPreview] = useState<string | null>(imageUrl || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Будь ласка, виберіть файл зображення');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      alert('Розмір файлу не повинен перевищувати 5MB');
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    onChange(file);
  };

  const handleRemove = () => {
    setPreview(null);
    onChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-2">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={disabled}
        className="hidden"
      />

      {preview ? (
        <div className="relative inline-block">
          <img
            src={preview}
            alt="Category preview"
            className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200 dark:border-gray-700"
          />
          {!disabled && (
            <button
              type="button"
              onClick={handleRemove}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
            >
              <HiX className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          disabled={disabled}
          className={classNames(
            'w-32 h-32 border-2 border-dashed rounded-lg flex flex-col items-center justify-center gap-2 transition-colors',
            disabled
              ? 'border-gray-200 bg-gray-50 cursor-not-allowed'
              : 'border-gray-300 hover:border-primary hover:bg-gray-50 dark:border-gray-600 dark:hover:border-primary dark:hover:bg-gray-800 cursor-pointer'
          )}
        >
          <HiPhotograph className="w-8 h-8 text-gray-400" />
          <span className="text-xs text-gray-500">Завантажити</span>
        </button>
      )}

      <p className="text-xs text-gray-500 dark:text-gray-400">
        Рекомендований розмір: 300x300px. Максимум 5MB.
      </p>
    </div>
  );
};

export default CategoryImageUpload;
