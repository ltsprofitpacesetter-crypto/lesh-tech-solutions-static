import { useState } from 'react'
import { Menu, X, ArrowRight, Code2, Smartphone, Zap, Cog, Lightbulb, CheckCircle2, Users, Rocket, MessageCircle } from 'lucide-react'
import Home from './pages/Home'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const renderPage = () => {
    switch(currentPage) {
      case 'services':
        return <Services />
      case 'about':
        return <About />
      case 'contact':
        return <Contact />
      default:
        return <Home />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">LT</span>
            </div>
            <span className="text-xl font-bold gradient-text">Lesh Tech</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            <button onClick={() => setCurrentPage('home')} className="hover:text-cyan-400 transition">Home</button>
            <button onClick={() => setCurrentPage('services')} className="hover:text-cyan-400 transition">Services</button>
            <button onClick={() => setCurrentPage('about')} className="hover:text-cyan-400 transition">About</button>
            <button onClick={() => setCurrentPage('contact')} className="hover:text-cyan-400 transition">Contact</button>
            <a href="tel:+27790719568" className="text-cyan-400 font-semibold">+27 79 071 9568</a>
            <button onClick={() => setCurrentPage('contact')} className="btn-primary">Get Started</button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-cyan-500/20 p-4 space-y-4">
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="block w-full text-left hover:text-cyan-400">Home</button>
            <button onClick={() => { setCurrentPage('services'); setMobileMenuOpen(false); }} className="block w-full text-left hover:text-cyan-400">Services</button>
            <button onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }} className="block w-full text-left hover:text-cyan-400">About</button>
            <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className="block w-full text-left hover:text-cyan-400">Contact</button>
            <a href="tel:+27790719568" className="block text-cyan-400 font-semibold">+27 79 071 9568</a>
            <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className="btn-primary w-full">Get Started</button>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        {renderPage()}
      </main>

      {/* WhatsApp Button */}
      <a href="https://wa.me/27790719568" target="_blank" rel="noopener noreferrer" className="fixed bottom-8 right-8 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition transform hover:scale-110 z-40">
        <MessageCircle size={24} />
      </a>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-cyan-500/20 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4 gradient-text">Lesh Tech Solutions</h3>
              <p className="text-gray-400 text-sm">Smart Digital Solutions for Modern Businesses</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button onClick={() => setCurrentPage('services')} className="hover:text-cyan-400">Web Development</button></li>
                <li><button onClick={() => setCurrentPage('services')} className="hover:text-cyan-400">Mobile Apps</button></li>
                <li><button onClick={() => setCurrentPage('services')} className="hover:text-cyan-400">AI Solutions</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><button onClick={() => setCurrentPage('about')} className="hover:text-cyan-400">About Us</button></li>
                <li><button onClick={() => setCurrentPage('contact')} className="hover:text-cyan-400">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400 text-sm">+27 79 071 9568</p>
              <p className="text-gray-400 text-sm">South Africa</p>
            </div>
          </div>
          <div className="border-t border-cyan-500/20 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2026 Lesh Tech Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
