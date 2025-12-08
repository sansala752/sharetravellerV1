'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Header from './Header';
import ProfileSetupStep from './ServiceProviderOnboarding/ProfileSetupStep';
import { ArrowRight } from 'lucide-react';

interface ProfileData {
  fullName: string;
  profilePicture: string;
  profilePictureFile?: File;
  phoneNumber: string;
  languages: string[];
}

export default function ProviderProfileSetup() {
  const { user } = useAuth();
  const supabase = createClient();
  const router = useRouter();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<ProfileData>({
    fullName: user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split('@')[0] || '',
    profilePicture: '',
    phoneNumber: '',
    languages: [],
  });

  const updateFormData = (data: Partial<ProfileData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const handleSave = async () => {
    if (!user) return;

    // Validate required fields
    if (!formData.fullName.trim() || !formData.phoneNumber.trim() || formData.languages.length === 0) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      // Upload profile picture
      let profilePictureUrl = formData.profilePicture;
      if (formData.profilePictureFile) {
        const fileExt = formData.profilePictureFile.name.split('.').pop();
        const fileName = `profiles/${user.id}/profile.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from('service-images')
          .upload(fileName, formData.profilePictureFile, {
            cacheControl: '3600',
            upsert: true
          });

        if (!uploadError) {
          const { data: { publicUrl } } = supabase.storage
            .from('service-images')
            .getPublicUrl(fileName);
          profilePictureUrl = publicUrl;
        }
      }

      // Update profile with all information
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ 
          role: 'service_provider',
          full_name: formData.fullName,
          profile_picture: profilePictureUrl,
          phone_number: formData.phoneNumber,
          languages: formData.languages,
          onboarding_completed: true,
        })
        .eq('id', user.id);

      if (profileError) {
        console.error('Error updating profile:', profileError);
        alert('Failed to update profile. Please try again.');
        return;
      }

      // Redirect to dashboard
      router.push('/provider/dashboard');
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = () => {
    return (
      formData.fullName.trim() !== '' &&
      formData.phoneNumber.trim() !== '' &&
      formData.languages.length > 0
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="py-8">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Profile</h1>
            <p className="text-gray-600">Set up your provider profile to start offering services</p>
          </div>

          {/* Form Content */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
            <ProfileSetupStep data={formData} updateData={updateFormData} user={user} />
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              disabled={!isFormValid() || isSubmitting}
              className={`
                flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-white transition-all
                ${isFormValid() && !isSubmitting
                  ? 'bg-orange-500 hover:bg-orange-600 shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 cursor-not-allowed'
                }
              `}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                <>
                  Save & Continue to Dashboard
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
