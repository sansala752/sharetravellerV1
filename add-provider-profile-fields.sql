-- Add profile picture, phone number, and languages to profiles table

ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS profile_picture TEXT,
ADD COLUMN IF NOT EXISTS phone_number TEXT,
ADD COLUMN IF NOT EXISTS languages TEXT[];

-- Add comment
COMMENT ON COLUMN profiles.profile_picture IS 'URL to the provider profile picture';
COMMENT ON COLUMN profiles.phone_number IS 'Contact phone number for service provider';
COMMENT ON COLUMN profiles.languages IS 'Array of languages the provider speaks';
