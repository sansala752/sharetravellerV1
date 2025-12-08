-- Fix RLS policies to allow public read access to service provider profiles
-- This is needed so travelers can see provider information when viewing services

-- Drop existing SELECT policies if they exist
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
DROP POLICY IF EXISTS "Users can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Enable read access for all users" ON profiles;

-- Create a new policy that allows anyone (authenticated or not) to read profiles
CREATE POLICY "Anyone can view profiles"
ON profiles
FOR SELECT
USING (true);

-- Keep the existing policies for INSERT and UPDATE
-- Users should only be able to insert/update their own profile
-- (These should already exist, but we're not touching them)

-- Verify the policy was created
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
FROM pg_policies
WHERE tablename = 'profiles'
ORDER BY policyname;
