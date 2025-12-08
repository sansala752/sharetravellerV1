-- Check service provider profiles
SELECT 
  id,
  role,
  full_name,
  profile_picture,
  phone_number,
  languages,
  onboarding_completed,
  created_at
FROM profiles
WHERE role = 'service_provider'
ORDER BY created_at DESC;

-- Check services with their provider information
SELECT 
  s.id,
  s.title,
  s.provider_id,
  p.full_name as provider_name,
  p.profile_picture as provider_picture,
  p.phone_number as provider_phone,
  p.languages as provider_languages
FROM services s
LEFT JOIN profiles p ON s.provider_id = p.id
ORDER BY s.created_at DESC;
