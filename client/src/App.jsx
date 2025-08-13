import { Button } from '@/components/ui/button'
import React from 'react'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <main>
      <Outlet />
    </main>
  )
}

export default App