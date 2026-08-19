import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      {!isHome && <Navbar />}
      <div className="min-h-screen flex flex-col relative z-0 overflow-x-clip">
        <main className={`flex-1 ${isHome ? '' : 'pt-16 md:pt-20'}`}>
          <Outlet />
        </main>
        {!isHome && <Footer />}
      </div>
    </>
  )
}
