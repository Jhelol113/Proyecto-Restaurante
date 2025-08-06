import React from 'react';

const PedidoList = ({ pedidos, total, removePedido, decreaseQuantity }) => {
  // Función para renderizar categorías y mostrar los ítems de cada categoría
  const renderCategory = (category, items, label) => {
    if (items.length === 0) return null;

    return (
      <div>
        <h3 className="text-xl font-semibold mb-4">{label}</h3>
        {items.map((item, index) => (
          <div key={index} className="flex justify-between items-center bg-white p-2 rounded-md shadow-sm mb-2">
            <div className="flex flex-col">
              <span>{item.description}</span>
              {item.paraLlevar && <span className="text-sm text-yellow-600">Para Llevar</span>}
              {item.quantity > 1 && <span>x{item.quantity}</span>}
            </div>
            <div className="flex items-center space-x-4">
              <span>{item.price} Soles</span>
              <button
                onClick={() => removePedido(category, index)}
                className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transform active:scale-95 transition duration-150 ease-in-out"
              >
                Eliminar
              </button>
              {item.quantity > 1 && (
                <button
                  onClick={() => decreaseQuantity(category, index)}
                  className="bg-yellow-500 text-white p-2 rounded-lg hover:bg-yellow-600 transform active:scale-95 transition duration-150 ease-in-out"
                >
                  Disminuir
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-gray-100 p-4 rounded-lg mt-6">
      <h3 className="text-xl font-semibold mb-4">Lista de Pedidos</h3>
      <div className="space-y-4">
        {/* Renderizar pedidos para cada categoría */}
        {renderCategory('Entradas', pedidos.Entradas, 'Entradas')}
        {renderCategory('Segundos', pedidos.Segundos, 'Segundos')}
        {renderCategory('Bebidas', pedidos.Bebidas, 'Bebidas')}
        {renderCategory('ParaLlevar', pedidos.ParaLlevar, 'Para Llevar')}
      </div>

      {/* Monto total */}
      <div className="flex justify-between mt-4 font-semibold">
        <span>Total:</span>
        <span>{total.toFixed(2)} Soles</span>
      </div>
    </div>
  );
};

export default PedidoList;
