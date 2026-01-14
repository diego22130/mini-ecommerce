import React from 'react';
import { useCart } from '../context/CartContext';

const CartPage = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  const totalGeneral = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSaveCart = async () => {
  // Asegúrate de que no haya corchetes de citas aquí
  const payload = {
    items: cart.map((item) => ({ 
      product: item.id, 
      quantity: item.quantity 
    }))
  };

  try {
    const response = await fetch('http://localhost:8000/api/cart/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      alert("¡Carrito guardado correctamente!"); // Requerimiento: Mostrar mensaje de confirmación [cite: 14]
      clearCart();
    } else {
      alert("Error al guardar en el servidor");
    }
  } catch (error) {
    console.error("Error en la conexión:", error);
  }
};

  if (cart.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 mb-4 text-lg">Tu carrito está vacío</p>
        <a href="/" className="text-indigo-600 font-medium">Volver a la tienda</a>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-3xl font-extrabold mb-8">Tu Carrito</h2>
        {cart.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-white p-6 rounded-2xl border border-gray-100">
            <div className="flex-1">
              <h4 className="font-bold text-lg">{item.name}</h4>
              <p className="text-gray-500 text-sm">${item.price} c/u</p>
            </div>
            <div className="flex items-center space-x-4">
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                className="w-16 p-2 border border-gray-200 rounded-lg text-center focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <p className="font-bold w-24 text-right">${(item.price * item.quantity).toFixed(2)}</p>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-red-400 hover:text-red-600 transition"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-8 rounded-2xl border border-gray-100 h-fit sticky top-24">
        <h3 className="text-xl font-bold mb-6">Resumen</h3>
        <div className="flex justify-between mb-4 pb-4 border-b border-gray-50">
          <span className="text-gray-500">Subtotal</span>
          <span className="font-medium">${totalGeneral.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-8">
          <span className="text-lg font-bold">Total</span>
          <span className="text-lg font-bold text-indigo-600">${totalGeneral.toFixed(2)}</span>
        </div>
        <button 
          onClick={handleSaveCart}
          className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-100"
        >
          Guardar carrito
        </button>
      </div>
    </div>
  );
};

export default CartPage;