import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import ProductList from './pages/ProductList';
import CartPage from './pages/CartPage';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
          <nav className="bg-white border-b border-gray-100 sticky top-0 z-10">
            <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
              <Link to="/" className="text-xl font-bold tracking-tight hover:text-gray-600 transition">
                MINI<span className="text-indigo-600">ECOM</span>
              </Link>
              <div className="space-x-8 text-sm font-medium">
                <Link to="/" className="hover:text-indigo-600 transition">Tienda</Link>
                <Link to="/carrito" className="bg-indigo-600 text-white px-4 py-2 rounded-full hover:bg-indigo-700 transition">
                  Carrito
                </Link>
              </div>
            </div>
          </nav>

          <main className="max-w-5xl mx-auto px-6 py-12">
            <Routes>
              <Route path="/" element={<ProductList />} />
              <Route path="/carrito" element={<CartPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;