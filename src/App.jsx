import { useState } from 'react'

import './App.css'
import Header from './components/Header'
import SportsNav from './components/SportsNav'
import SidebarMatches from './components/SidebarMatches'
import ContentArea from './components/ContentArea'
import LoginModal from './components/LoginModal'

export default function App() {
  // remember whether the login modal is open
  const [showLogin, setShowLogin] = useState(false)

  return (
    <div className="app-root">
      {/* pass a function that opens the modal */}
      <Header onLoginClick={() => setShowLogin(true)} />
      <SportsNav />
      <main className="layout">
        <SidebarMatches />
        <ContentArea />
      </main>

      {/* only render the modal when showLogin is true */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </div>
  )
}