import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('http://localhost:8000/api/products/')
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  // Función para manejar el click, agregar y mostrar la alerta
  const handleAddToCart = (product) => {
    addToCart(product); // Lógica del context
    alert(`¡${product.name} se ha agregado al carrito!`); // Alerta solicitada
  };

  return (
    <section>
      <h2 className="text-3xl font-extrabold mb-8">Productos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
            <div className="h-48 bg-gray-100 rounded-xl mb-4 flex items-center justify-center text-gray-400">
              {/* Espacio para imagen */}
              <span>Sin Imagen</span>
            </div>
            <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
            <p className="text-gray-500 mb-4">${product.price}</p>
            <button 
              onClick={() => handleAddToCart(product)}
              className="w-full py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-indigo-600 transition-colors"
            >
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductList;