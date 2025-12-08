'use client';

import { useState, useRef } from 'react';
import { User, Phone, Languages, Camera } from 'lucide-react';

interface ProfileSetupStepProps {
  data: {
    fullName: string;
    profilePicture: string;
    phoneNumber: string;
    languages: string[];
  };
  updateData: (data: any) => void;
  user: any;
}

const AVAILABLE_LANGUAGES = [
  'English',
  'Sinhala',
  'Tamil',
  'German',
  'French',
  'Spanish',
  'Chinese',
  'Japanese',
  'Korean',
  'Russian',
  'Italian',
  'Dutch',
];

export default function ProfileSetupStep({ data, updateData }: ProfileSetupStepProps) {
  const [previewImage, setPreviewImage] = useState(data.profilePicture || '');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviewImage(result);
        updateData({ profilePicture: result, profilePictureFile: file });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLanguageToggle = (language: string) => {
    const currentLanguages = data.languages || [];
    const newLanguages = currentLanguages.includes(language)
      ? currentLanguages.filter(l => l !== language)
      : [...currentLanguages, language];
    updateData({ languages: newLanguages });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Profile Setup</h2>
        <p className="text-gray-600">Add your profile details to build trust with travelers</p>
      </div>

      {/* Profile Picture */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative">
          <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-200 border-4 border-white shadow-lg">
            {previewImage ? (
              <img 
                src={previewImage} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-orange-400 to-orange-600">
                <User className="w-16 h-16 text-white" />
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="absolute bottom-0 right-0 bg-orange-500 hover:bg-orange-600 text-white rounded-full p-3 shadow-lg transition"
          >
            <Camera className="w-5 h-5" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </div>
        <p className="text-sm text-gray-500 mt-3">Click the camera icon to upload your profile picture</p>
      </div>

      {/* Full Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4" />
            Full Name *
          </div>
        </label>
        <input
          type="text"
          value={data.fullName || ''}
          onChange={(e) => updateData({ fullName: e.target.value })}
          placeholder="Enter your full name"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
          required
        />
        <p className="text-xs text-gray-500 mt-1">This name will be visible to travelers</p>
      </div>

      {/* Phone Number */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            Phone Number *
          </div>
        </label>
        <input
          type="tel"
          value={data.phoneNumber || ''}
          onChange={(e) => updateData({ phoneNumber: e.target.value })}
          placeholder="+94 XX XXX XXXX"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-gray-900"
          required
        />
        <p className="text-xs text-gray-500 mt-1">Travelers will use this to contact you</p>
      </div>

      {/* Languages */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          <div className="flex items-center gap-2">
            <Languages className="w-4 h-4" />
            Languages You Speak *
          </div>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {AVAILABLE_LANGUAGES.map((language) => (
            <button
              key={language}
              type="button"
              onClick={() => handleLanguageToggle(language)}
              className={`
                px-4 py-3 rounded-lg border-2 transition-all text-sm font-medium
                ${(data.languages || []).includes(language)
                  ? 'border-orange-500 bg-orange-50 text-orange-700'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                }
              `}
            >
              {language}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Select all languages you can communicate in ({(data.languages || []).length} selected)
        </p>
      </div>
    </div>
  );
}
