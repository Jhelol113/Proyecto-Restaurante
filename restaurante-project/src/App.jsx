import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Category from './components/Category';
import PedidoList from './components/PedidoList';

const App = () => {
  const [pedidos, setPedidos] = useState({
    Entradas: [],
    Segundos: [],
    Bebidas: [],
    ParaLlevar: [],
  });

  const [isParaLlevarActive, setIsParaLlevarActive] = useState(false);

  // Función para agregar un ítem al pedido
  const addPedido = (description, price, category, paraLlevar) => {
    const newPedidos = { ...pedidos };
    const targetCategory = paraLlevar ? 'ParaLlevar' : category;

    // Verificar si el ítem ya existe en la categoría correspondiente (por nombre y precio)
    const existingItemIndex = newPedidos[targetCategory].findIndex(
      (item) => item.description === description && item.price === price && item.paraLlevar === paraLlevar
    );

    if (existingItemIndex >= 0) {
      // Si el ítem ya existe, incrementar la cantidad
      newPedidos[targetCategory][existingItemIndex].quantity += 1;
    } else {
      // Si el ítem no existe, agregarlo con cantidad 1
      newPedidos[targetCategory].push({
        description,
        price,
        quantity: 1,
        paraLlevar: paraLlevar, // Marca si es para llevar
      });
    }

    setPedidos(newPedidos);
  };

  // Función para eliminar un pedido
  const removePedido = (category, index) => {
    const newPedidos = { ...pedidos };
    newPedidos[category].splice(index, 1);
    setPedidos(newPedidos);
  };

  // Función para disminuir la cantidad de un ítem
  const decreaseQuantity = (category, index) => {
    const newPedidos = { ...pedidos };
    const item = newPedidos[category][index];

    if (item.quantity === 1) {
      newPedidos[category].splice(index, 1);
    } else {
      newPedidos[category][index].quantity -= 1;
    }

    setPedidos(newPedidos);
  };

  // Función para calcular el total
  const calcularTotal = () => {
    let total = 0;

    // Categorías de entradas, segundos y bebidas
    const entradas = pedidos.Entradas;
    const segundos = pedidos.Segundos;
    const bebidas = pedidos.Bebidas;

    // Precios base de las entradas, segundos y bebidas
    const entradaPrecio = entradas.length > 0 ? parseFloat(entradas[0].price) : 0;
    const segundoPrecio = segundos.length > 0 ? parseFloat(segundos[0].price) : 0;
    const bebidaPrecio = bebidas.length > 0 ? parseFloat(bebidas[0].price) : 0;

    // Cantidades de entradas, segundos y bebidas
    const entradaCantidad = entradas.reduce((acc, item) => acc + item.quantity, 0);
    const segundoCantidad = segundos.reduce((acc, item) => acc + item.quantity, 0);
    const bebidaCantidad = bebidas.reduce((acc, item) => acc + item.quantity, 0);

    // **1. Si hay una entrada y un segundo**
    if (entradaCantidad > 0 && segundoCantidad > 0) {
      total = 10; // 10 soles por una entrada + un segundo
    }

    // **2. Si hay más de una entrada o más de un segundo**
    if (entradaCantidad > 0) {
      total += entradaCantidad * entradaPrecio; // Multiplicamos la cantidad por el precio de la entrada
    }

    if (segundoCantidad > 0) {
      total += segundoCantidad * segundoPrecio; // Multiplicamos la cantidad por el precio del segundo
    }

    // **3. Lógica para "Para Llevar"**
    const aplicarParaLlevar = (items) => {
      return items.reduce((acc, item) => {
        const itemPrice = item.paraLlevar ? parseFloat(item.price) + 1 : parseFloat(item.price); // Sumar 1 sol si es para llevar
        return acc + itemPrice * item.quantity;
      }, 0);
    };

    // Sumar el total para los "Para Llevar"
    total += aplicarParaLlevar(entradas);
    total += aplicarParaLlevar(segundos);
    total += aplicarParaLlevar(bebidas);

    // **4. Si uno es "Para Llevar" y el otro no, el total será 11 soles**
    if ((entradas.some(item => item.paraLlevar) && !segundos.some(item => item.paraLlevar)) || 
        (segundos.some(item => item.paraLlevar) && !entradas.some(item => item.paraLlevar))) {
      total = 11; // 1 para llevar y 1 no para llevar
    }

    // **5. Si ambos son "Para Llevar", el total será 12 soles**
    if (entradas.some(item => item.paraLlevar) && segundos.some(item => item.paraLlevar)) {
      total = 12; // Ambos para llevar
    }

    return total;
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="flex-1 p-6 flex">
        {/* Lista de pedidos */}
        <div className="w-1/4 mr-6">
          <PedidoList
            pedidos={pedidos}
            total={calcularTotal()}  // El total se calcula y se muestra correctamente
            removePedido={removePedido}  // Pasar removePedido como prop
            decreaseQuantity={decreaseQuantity}  // Pasar decreaseQuantity como prop
          />
        </div>

        {/* Grid de categorías apiladas verticalmente */}
        <div className="flex-1">
          <div className="flex flex-col gap-6">
            <Category
              title="Entradas"
              addPedido={addPedido}
              category="Entradas"
              setIsParaLlevarActive={setIsParaLlevarActive}
              isParaLlevarActive={isParaLlevarActive}
            />
            <Category
              title="Segundos"
              addPedido={addPedido}
              category="Segundos"
              setIsParaLlevarActive={setIsParaLlevarActive}
              isParaLlevarActive={isParaLlevarActive}
            />
            <Category
              title="Bebidas"
              addPedido={addPedido}
              category="Bebidas"
              setIsParaLlevarActive={setIsParaLlevarActive}
              isParaLlevarActive={isParaLlevarActive}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
