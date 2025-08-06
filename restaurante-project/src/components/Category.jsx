import React, { useState, useEffect } from 'react';

const Category = ({ title, addPedido, category, isParaLlevarActive, setIsParaLlevarActive }) => {
  // Cargar ítems desde localStorage, si existen
  const loadItemsFromLocalStorage = () => {
    const savedItems = localStorage.getItem(title);
    return savedItems ? JSON.parse(savedItems) : [];
  };

  const [items, setItems] = useState(loadItemsFromLocalStorage());
  const [isEditingEnabled, setIsEditingEnabled] = useState(false); // Estado para controlar la edición de los ítems
  const [newItem, setNewItem] = useState({ description: '', price: '' });

  // Función para agregar un ítem
  const addItem = (description, price) => {
    if (!description || !price) {
      alert("Por favor ingresa una descripción y un precio válidos.");
      return; // No agregar si la descripción o el precio están vacíos
    }
    const newItems = [
      ...items,
      { id: Date.now(), description, price }
    ];
    setItems(newItems);
    localStorage.setItem(title, JSON.stringify(newItems)); // Guardamos en localStorage

  };

  // Función para eliminar un ítem
  const removeItem = (id) => {
    const updatedItems = items.filter(item => item.id !== id);
    setItems(updatedItems);
    localStorage.setItem(title, JSON.stringify(updatedItems)); // Guardamos en localStorage
  };

  // Función para manejar el toggle del botón "Para llevar"
  const handleParaLlevarToggle = () => {
    // Cambiar el estado del toggle
    setIsParaLlevarActive(!isParaLlevarActive);
  };

  // Función para habilitar/deshabilitar la edición de los ítems
  const handleEditToggle = () => {
    setIsEditingEnabled(!isEditingEnabled);
  };

  // Función para manejar el cambio en el campo de descripción
  const handleDescriptionChange = (e, id) => {
    const updatedItems = items.map(item =>
      item.id === id ? { ...item, description: e.target.value } : item
    );
    setItems(updatedItems);
    localStorage.setItem(title, JSON.stringify(updatedItems)); // Guardamos en localStorage
  };

  // Función para manejar el cambio en el campo de precio (solo números)
  const handlePriceChange = (e, id) => {
    const value = e.target.value;
    if (/^\d+$/.test(value) || value === "") {
      const updatedItems = items.map(item =>
        item.id === id ? { ...item, price: value } : item
      );
      setItems(updatedItems);
      localStorage.setItem(title, JSON.stringify(updatedItems)); // Guardamos en localStorage
    }
  };

  // Función para manejar el clic en un ítem y agregarlo al pedido
  const handleItemClick = (description, price, e) => {
    if (!isEditingEnabled) {
      // Evitar que el clic en el botón "Eliminar" también agregue el ítem
      e.stopPropagation(); // Evita que el evento de clic en el ítem se propague y ejecute `handleItemClick`
      const finalPrice = price;  // El precio ya fue ajustado previamente, no lo incrementamos aquí
      const paraLlevar = isParaLlevarActive; // Marca el ítem como "Para Llevar" si el toggle está activo
      addPedido(description, finalPrice, category, paraLlevar); // Agrega el ítem con la etiqueta "Para Llevar"
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-2 border-gray-300 rounded-lg p-4 mt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">{title}</h2>

          {/* Toggle de edición */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleEditToggle}
              className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transform active:scale-95 transition duration-150 ease-in-out"
            >
              {isEditingEnabled ? 'Desactivar Edición' : 'Activar Edición'}
            </button>

            {/* Solo mostrar el toggle "Para llevar" en Entradas y Segundos */}
            {(title === "Entradas" || title === "Segundos") && (
              <button
                onClick={handleParaLlevarToggle}
                className={`bg-yellow-500 text-white p-2 rounded-lg hover:bg-yellow-600 transform active:scale-95 transition duration-150 ease-in-out`}
              >
                {isParaLlevarActive ? "Quitar Para Llevar" : "Activar Para Llevar"}
              </button>
            )}
          </div>
        </div>

        <div className="mt-4">
          {/* Mostrar los ítems en 3 columnas por fila */}
          <div className="grid grid-cols-3 gap-4">
            {items.map((item) => {
              const priceToShow = isParaLlevarActive ? (parseFloat(item.price) + 1).toFixed(2) : item.price; // Aumentamos el precio si está activado el toggle
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between items-start bg-gray-100 p-4 rounded-lg shadow-sm mb-4"
                  onClick={(e) => handleItemClick(item.description, priceToShow, e)} // Agregar a la lista de pedidos al hacer clic
                >
                  {isEditingEnabled ? (
                    <div className="flex flex-col space-y-2">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => handleDescriptionChange(e, item.id)}
                        className="p-2 border border-gray-300 rounded-md"
                      />
                      <input
                        type="number"
                        value={item.price}
                        onChange={(e) => handlePriceChange(e, item.id)} // Llamada a la función de validación del precio
                        className="p-2 border border-gray-300 rounded-md"
                      />
                    </div>
                  ) : (
                    <div className="flex flex-col space-y-2">
                      <span>{item.description}</span>
                      <span>{priceToShow} Soles</span> {/* Mostramos el precio ajustado si el toggle está activado */}
                    </div>
                  )}
                  {isEditingEnabled && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation(); // Evitar que el clic también active la acción de agregar a la lista de pedidos
                        removeItem(item.id);
                      }}
                      className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transform active:scale-95 transition duration-150 ease-in-out mt-2"
                    >
                      Eliminar
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Botón para agregar nuevo ítem solo si la edición está activada */}
          {isEditingEnabled && (
            <div className="flex justify-between space-x-2 mt-4">
              <button
                onClick={() => addItem(newItem.description, newItem.price)} // Solo agregar si la descripción y precio no están vacíos
                className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 transform active:scale-95 transition duration-150 ease-in-out"
              >
                +
              </button>

              <div>
                <input
                  type="text"
                  placeholder="Descripción"
                  value={newItem.description}
                  onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                  className="p-2 border border-gray-300 rounded-md"
                />
                <input
                  type="number"
                  placeholder="Precio"
                  value={newItem.price}
                  onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                  className="p-2 border border-gray-300 rounded-md mt-2"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Category;
