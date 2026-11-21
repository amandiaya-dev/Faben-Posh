import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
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

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-40 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="text-2xl font-bold text-brand-600 tracking-tight">Faben Posh</Link>
          <div className="hidden md:flex gap-8">
            <Link to="/" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">Home</Link>
            <Link to="/shop" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">Shop</Link>
            <a href="/#location" className="text-gray-700 hover:text-brand-600 font-medium transition-colors">Location</a>
          </div>
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-3 shadow-lg">
          <Link to="/" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-brand-600 font-medium">Home</Link>
          <Link to="/shop" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-brand-600 font-medium">Shop</Link>
          <a href="/#location" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-brand-600 font-medium">Location</a>
        </div>
      )}
    </nav>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={generateGeneralWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-xl z-50 transition-transform hover:scale-110 flex items-center justify-center"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  );
}

function Footer() {
  return (
    <footer className="bg-brand-900 text-gray-300 py-12 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-white font-bold text-lg mb-4">Faben Posh</h3>
        <p className="text-sm mb-6">Your trusted source for authentic Ghanaian fabrics, Kente, and ready-made fashion in Bortianor.</p>
        <p className="text-xs text-gray-500">© {new Date().getFullYear()} Faben Posh. All rights reserved.</p>
        <div className="mt-4">
          <Link to="/admin/login" className="text-xs text-gray-600 hover:text-gray-400">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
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