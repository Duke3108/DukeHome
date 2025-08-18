import { Header } from '@/components/headers'
import { UserSidebar } from '@/components/sidebars'
import useMeStore from '@/zustand/useMeStore'
import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const UserLayout = () => {
  const {user} = useMeStore()

  if(!user) {
    return <Navigate to="/" replace />
  }
  return (
    <div>
      <Header />
      <div className='flex h-[calc(100vh-96px)] bg-slate-100'>
        <div className='w-[250px] h-full flex-none'>
          <UserSidebar />
        </div>
        <div className='flex-auto py-6'><Outlet/></div>
      </div>
    </div>
  )
}

export default UserLayout