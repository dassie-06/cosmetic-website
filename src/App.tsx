import { useState } from 'react'
import type { Page } from './types'
import NavBar from './components/NavBar'
import LoginPage from './Pages/LoginPage'
import HomePage from './Pages/HomePage'
import AboutPage from './Pages/AboutPage'
import ContactPage from './Pages/ContactPage'
import ServicesPage from './Pages/ServicesPage'
import ShopPage from './Pages/ShopPage'
import SkinQuizPage from './Pages/SkinQuizPage'
import AdminPage from './Pages/AdminPage'

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [userName, setUserName] = useState('')

  const handleLogin = (name: string, admin: boolean) => {
    setIsLoggedIn(true)
    setIsAdmin(admin)
    setUserName(name)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setIsAdmin(false)
    setUserName('')
    setPage('home')
  }

  // Login page
  if (page === 'login' || page === 'forgot-password') {
    return (
      <LoginPage
        onLogin={handleLogin}
        onNavigate={setPage}
      />
    )
  }

  // Admin page
  if (page === 'admin') {
    if (!isLoggedIn || !isAdmin) {
      return <HomePage onNavigate={setPage} />
    }

    return <AdminPage onNavigate={setPage} />
  }

  return (
    <div className="min-h-screen bg-[#fff8f8]">
      <NavBar
        page={page}
        onNavigate={setPage}
        isLoggedIn={isLoggedIn}
        isAdmin={isAdmin}
        userName={userName}
        onLogout={handleLogout}
      />

      {page === 'home' && (
        <HomePage onNavigate={setPage} />
      )}

      {page === 'about' && (
        <AboutPage onNavigate={setPage} />
      )}

      {page === 'contact' && (
        <ContactPage onNavigate={setPage} />
      )}

      {page === 'services' && (
        <ServicesPage onNavigate={setPage} />
      )}

      {page === 'shop' && (
        <ShopPage onNavigate={setPage} />
      )}

      {(page === 'quiz' || page === 'results') && (
        <SkinQuizPage onNavigate={setPage} />
      )}
    </div>
  )
}
