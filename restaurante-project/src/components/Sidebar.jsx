import React from 'react';

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white p-6">
      {/* Encabezado del Sidebar */}
      <h2 className="text-2xl font-bold text-white mb-8">MAIN MENU</h2>

      {/* Menú Principal */}
      <ul className="space-y-4">
        <li>
          <a href="#" className="block py-2 px-4 rounded-lg hover:bg-gray-700 transition">
            Inicio
          </a>
        </li>
        <li>
          <a href="#" className="block py-2 px-4 rounded-lg hover:bg-gray-700 transition">
            Registrar pedido
          </a>
        </li>
        <li>
          <a href="#" className="block py-2 px-4 rounded-lg hover:bg-gray-700 transition">
            Confirmar Pago
          </a>
        </li>
      </ul>

      {/* Sección de 'Other menu' */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold">Other menu</h3>
        <ul className="space-y-4 mt-4">
          <li>
            <a href="#" className="block py-2 px-4 rounded-lg hover:bg-gray-700 transition">
              Cerrar sesión
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
