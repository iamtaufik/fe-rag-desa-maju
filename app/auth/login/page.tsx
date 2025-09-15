import { LoginForm } from '@/components/shared/LoginForm'
import React from 'react'

const Page = () => {
  return (
    <div className="h-full min-h-screen flex w-full">
        <div className="relative w-1/2 min-h-screen overflow-hidden">
            <div className="absolute inset-0 bg-[url('/assets/bg-hero.jpeg')] bg-cover bg-center"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/70 via-blue-600/60 to-blue-800/50"></div>
            <div className="relative z-10 flex items-center justify-center h-full text-white">
            </div>
        </div>

        <div className="w-1/2 h-full min-h-screen flex items-center justify-center">
            <LoginForm />
        </div>
    </div>
  )
}

export default Page