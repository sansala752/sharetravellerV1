-- Add profile picture and phone number to profiles table for user profiles

ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS profile_picture TEXT,
ADD COLUMN IF NOT EXISTS phone_number TEXT;

-- Add comments
COMMENT ON COLUMN profiles.profile_picture IS 'URL to the user profile picture stored in Supabase Storage';
COMMENT ON COLUMN profiles.phone_number IS 'Contact phone number for the user';
