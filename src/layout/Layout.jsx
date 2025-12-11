import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import "../styles/style.css"
import ScrollToTop from '../components/ScrollToTop'
import Header from '../components/Header'
import Footer from '../components/Footer'

function Layout() {
  return (
    <>

<ScrollToTop />

<Header />

    <main>
        <Outlet />
    </main>

    <Footer />
    </>
  )
}

export default Layout