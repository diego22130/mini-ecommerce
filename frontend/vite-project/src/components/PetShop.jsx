import React, { useState } from 'react';
import { ShoppingCart, PawPrint, Heart, Search } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "Cama Ortopédica 'Nube'",
    price: 45.00,
    category: "Descanso",
    image: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&q=80&w=500",
  },
  {
    id: 2,
    name: "Arnés de Cáñamo Orgánico",
    price: 28.50,
    category: "Paseo",
    image: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&q=80&w=500",
  },
  {
    id: 3,
    name: "Bálsamo para Patitas Bio",
    price: 12.99,
    category: "Cuidado",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=500",
  },
  {
    id: 4,
    name: "Juguete de Cuerda Natural",
    price: 15.00,
    category: "Juego",
    image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&q=80&w=500",
  },
];

export default function PetShop() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-slate-800 font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-600 p-2 rounded-xl">
              <PawPrint className="text-white" size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-emerald-900">AnimaStore</span>
          </div>
          
          <div className="hidden md:flex gap-8 font-medium text-stone-600">
            <a href="#" className="hover:text-emerald-600 transition-colors">Tienda</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Sobre Nosotros</a>
            <a href="#" className="hover:text-emerald-600 transition-colors">Refugios</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:bg-stone-100 rounded-full transition-colors">
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-6xl mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-stone-900 mb-4">
          Cuidado con <span className="text-emerald-600">consciencia</span> animal.
        </h1>
        <p className="text-stone-500 max-w-xl mx-auto text-lg">
          Productos seleccionados para el bienestar de tu compañero, respetando el planeta y a todas las especies.
        </p>
      </header>

      {/* Product Grid */}
      <main className="max-w-6xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group relative bg-white rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100">
              {/* Image Container */}
              <div className="aspect-square overflow-hidden rounded-2xl bg-stone-100 relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full shadow-sm hover:text-red-500 transition-colors">
                  <Heart size={18} />
                </button>
              </div>

              {/* Info */}
              <div className="mt-4 space-y-1">
                <span className="text-[10px] uppercase tracking-widest font-bold text-emerald-600">{product.category}</span>
                <h3 className="text-lg font-semibold text-stone-800 truncate">{product.name}</h3>
                <p className="text-xl font-bold text-stone-900">${product.price.toFixed(2)}</p>
              </div>

              {/* Add to Cart */}
              <button 
                onClick={() => setCartCount(prev => prev + 1)}
                className="w-full mt-4 bg-stone-900 text-white py-3 rounded-2xl font-semibold hover:bg-emerald-700 transition-colors active:scale-95 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={18} />
                Añadir
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* Footer / Donation CTA */}
      <footer className="bg-emerald-50 py-12 border-t border-emerald-100">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-sm font-bold mb-4">
            Causa Animalista
          </div>
          <h2 className="text-2xl font-bold text-stone-800 mb-2">El 5% de tu compra va a refugios</h2>
          <p className="text-stone-600 underline cursor-pointer hover:text-emerald-700">Conoce los refugios con los que colaboramos este mes</p>
        </div>
      </footer>
    </div>
  );
}