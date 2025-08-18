/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from "@/components/ui/sonner"
import useMeStore from '@/zustand/useMeStore'
import useAppStore from '@/zustand/useAppStore'

const App = () => {
  const { token, getUser } = useMeStore();
  const {getProvinces} = useAppStore()

  useEffect(() => {
    getProvinces();
  }, []);

  useEffect(() => {
    if (token) {
      getUser();
    }
  }, [token]);

  return (
    <main>
      <Outlet />
      <Toaster 
        position="top-right"
        expand={false}
        richColors
      />
    </main>
  )
}

export default App