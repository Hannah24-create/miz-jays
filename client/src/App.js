import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import About from './pages/About'
import Portfolio from './pages/Portfolio'
import Shop from './pages/Shop'
import AOS from 'aos'
import 'aos/dist/aos.css'
import './App.css'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AdminServices from './pages/AdminServices'
import AdminProducts from './pages/AdminProducts'
import AdminPortfolio from './pages/AdminPortfolio'
import ProtectedRoute from './components/ProtectedRoute'
import { AnimatePresence } from 'framer-motion'

function AnimatedRoutes({ darkMode, toggleTheme }) {
    const location = useLocation()

    return (
        <>
            <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
            <main className='main-content'>
                <AnimatePresence mode='wait'>
                    <Routes location={location} key={location.pathname}>
                        <Route path='/' element={<Home />} />
                        <Route path='/services' element={<Services />} />
                        <Route path='/services/:id' element={<ServiceDetail />} />
                        <Route path='/about' element={<About />} />
                        <Route path='/portfolio' element={<Portfolio />} />
                        <Route path='/shop' element={<Shop />} />
                        <Route path='/admin' element={<AdminLogin />} />
                        <Route path='/admin/dashboard' element={
                            <ProtectedRoute>
                                <AdminDashboard />
                            </ProtectedRoute>
                        } />
                        <Route path='/admin/services' element={
                            <ProtectedRoute>
                                <AdminServices />
                            </ProtectedRoute>
                        } />
                        <Route path='/admin/products' element={
                            <ProtectedRoute>
                                <AdminProducts />
                            </ProtectedRoute>
                        } />
                        <Route path='/admin/portfolio' element={
                            <ProtectedRoute>
                                <AdminPortfolio />
                            </ProtectedRoute>
                        } />
                    </Routes>
                </AnimatePresence>
            </main>
            <Footer />
        </>
    )
}

function App() {
    const [darkMode, setDarkMode] = useState(false)

    useEffect(() => {
        AOS.init({
            duration: 800,
            once: false,
            mirror: true
        })
    }, [])

    const toggleTheme = () => {
        setDarkMode(!darkMode)
    }

    return (
        <Router>
            <div className={darkMode ? 'app dark' : 'app light'}>
                <AnimatedRoutes
                    darkMode={darkMode}
                    toggleTheme={toggleTheme}
                />
            </div>
        </Router>
    )
}

export default App