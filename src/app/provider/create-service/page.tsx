'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import ServiceProviderOnboarding from '@/components/ServiceProviderOnboarding'

export default function CreateServicePage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/provider/auth')
    }
  }, [user, loading])

  const handleOnboardingComplete = () => {
    // Redirect back to dashboard after creating service
    router.push('/provider/dashboard')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return <ServiceProviderOnboarding onComplete={handleOnboardingComplete} />
}
