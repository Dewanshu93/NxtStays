
import { Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/MainContent'
import MainContent from './pages/MainContent'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignUpPage'


function App() {
  

  return (
    <Routes>
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/*" element={<MainContent />} />
    </Routes>
  )
}

export default App
