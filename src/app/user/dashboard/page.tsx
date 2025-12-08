'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { createClient } from '@/lib/supabase/client'
import UserHome from '@/app/pages/UserHome'

export default function UserDashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const supabase = createClient()
  const [checkingProfile, setCheckingProfile] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/user/auth')
    } else if (user) {
      checkProfile()
    }
  }, [user, loading, router])

  const checkProfile = async () => {
    if (!user) return

    const { data } = await supabase
      .from('profiles')
      .select('onboarding_completed, full_name')
      .eq('id', user.id)
      .single()

    // If onboarding not completed, redirect to onboarding
    if (!data?.onboarding_completed || !data?.full_name) {
      router.push('/user/onboarding')
    } else {
      setCheckingProfile(false)
    }
  }

  if (loading || checkingProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return <UserHome />
}
