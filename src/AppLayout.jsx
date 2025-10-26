import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Outlet } from 'react-router-dom'
import TopNavbar from './components/TopNavbar'

const AppLayout = () => {
  return (
    <>
      <TopNavbar />
            <Outlet />
      <Footer />
    </>
  )
}

export default AppLayout
