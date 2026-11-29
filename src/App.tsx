import { HashRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useState } from 'react';
import { Menu, MessageCircle } from 'lucide-react';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ProductForm from './components/admin/ProductForm';
import ProtectedRoute from './components/ProtectedRoute';
import { generateGeneralWhatsAppLink } from './lib/whatsapp';
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import About from './pages/About';
import { useEffect } from 'react'; // Make sure this is imported at the top!

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      {/* Standard h-16 height with proper alignment */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo Area - Fixed size prevents layout shifts */}
        <Link to="/" className="flex-shrink-0 flex items-center">
          <img 
            src="/logo.png" 
            alt="Faben Posh Ventures" 
            className="h-12 w-auto object-contain" 
          />
        </Link>

        {/* Desktop Menu - Properly spaced and aligned right */}
        <div className="hidden md:flex gap-6 items-center ml-auto">
          <Link to="/" className="text-gray-700 hover:text-brand-600 font-medium transition-colors text-sm">Home</Link>
          <Link to="/shop" className="text-gray-700 hover:text-brand-600 font-medium transition-colors text-sm">Shop</Link>
          <Link to="/about" className="text-gray-700 hover:text-brand-600 font-medium transition-colors text-sm">About</Link>
          <a href="/#location" className="text-gray-700 hover:text-brand-600 font-medium transition-colors text-sm">Location</a>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700 p-2 ml-4">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-3 shadow-lg">
          <Link to="/" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-brand-600 font-medium">Home</Link>
          <Link to="/shop" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-brand-600 font-medium">Shop</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-brand-600 font-medium">About</Link>
          <a href="/#location" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-brand-600 font-medium">Location</a>
        </div>
      )}
    </nav>
  );
}
function FloatingWhatsApp() {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Options Menu */}
      {showOptions && (
        <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-3 mb-2 animate-in fade-in slide-in-from-bottom-2 duration-200 min-w-[180px]">
          <p className="text-xs font-semibold text-gray-500 mb-2 px-1">Contact Owner:</p>
          
          <a 
            href={generateGeneralWhatsAppLink(false)}
            target="_blank" rel="noopener noreferrer"
            onClick={() => setShowOptions(false)}
            className="flex items-center gap-3 px-4 py-2 hover:bg-green-50 rounded-lg transition-colors w-full"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <div className="text-left">
              <span className="block text-sm font-medium text-gray-700">Primary Line</span>
              <span className="block text-[10px] text-gray-400">{import.meta.env.VITE_WHATSAPP_PRIMARY}</span>
            </div>
          </a>
          
          <a 
            href={generateGeneralWhatsAppLink(true)}
            target="_blank" rel="noopener noreferrer"
            onClick={() => setShowOptions(false)}
            className="flex items-center gap-3 px-4 py-2 hover:bg-green-50 rounded-lg transition-colors w-full mt-1"
          >
            <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
            <div className="text-left">
              <span className="block text-sm font-medium text-gray-700">Backup Line</span>
              <span className="block text-[10px] text-gray-400">{import.meta.env.VITE_WHATSAPP_BACKUP}</span>
            </div>
          </a>
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={() => setShowOptions(!showOptions)}
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center group relative"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        {!showOptions && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
        )}
      </button>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-900 text-gray-300 py-12 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {/* Brand & Motto */}
        <div>
          <img src="/logo.png" alt="Faben Posh Ventures" className="h-12 w-auto mb-4 bg-white p-2 rounded" />
          <p className="text-sm italic text-brand-100">"Home of quality and affordable African print and many more."</p>
        </div>

               {/* Social Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Follow Us</h4>
        
<div className="flex gap-4">
  {/* Updated Facebook Link */}
  <a 
    href="https://www.facebook.com/share/1EsXGBbkFc/?mibextid=wwXIfr" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="bg-white/10 hover:bg-blue-600 p-3 rounded-full transition-colors"
    aria-label="Facebook"
  >
    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
    </svg>
  </a>
  
  {/* Updated Instagram Link */}
  <a 
    href="https://www.instagram.com/fabenposh_ventures?cnvx=NHozd3lkNXRuMDRs" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="bg-white/10 hover:bg-pink-600 p-3 rounded-full transition-colors"
    aria-label="Instagram"
  >
    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
    </svg>
  </a>

  {/* TikTok Icon (New Addition) */}
  <a 
    href="https://www.tiktok.com/@faben.posh?_r=1&_t=ZS-9BodJjPF0gZ" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="bg-white/10 hover:bg-gray-800 p-3 rounded-full transition-colors"
    aria-label="TikTok"
  >
    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
  </a>
</div>
</div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/shop" className="hover:text-white transition-colors">Shop</Link></li>
            <li><a href="/#location" className="hover:text-white transition-colors">Visit Our Store</a></li>
           
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-10 pt-8 border-t border-gray-700 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Faben Posh Ventures. All rights reserved.
      </div>
    </footer>
  );
}

 

export default function App() {
  // Secret Admin Access: Press Ctrl+Shift+A
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        window.location.href = '/#/admin/login';
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AuthProvider>
      <ProductProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:slug" element={<ProductDetail />} />
                
                {/* Admin Routes */}
                <Route path="/admin/login" element={<Login />} />
                <Route path="/admin/dashboard" element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } />
                <Route path="/admin/product/new" element={
                  <ProtectedRoute>
                    <ProductForm />
                  </ProtectedRoute>
                } />
                <Route path="/admin/product/:id/edit" element={
                  <ProtectedRoute>
                    <ProductForm />
                  </ProtectedRoute>
                } />
                <Route path="/about" element={<About />} />
              </Routes>

            </main>
            <Footer />
            <FloatingWhatsApp />
          </div>
        </Router>
      </ProductProvider>
    </AuthProvider>
  );
}