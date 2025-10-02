import { useState } from "react";
import "./App.css";
import List from "./components/List";
import groceriesList from "./groceriesList";
import Cart from "./components/Cart";

function App() {
  const [itemInCart, setItemInCart] = useState([]);

  const addProduct = (item) => {
    const productExists = itemInCart.find((product) => product.id === item.id);
    if (productExists) {
      setItemInCart(
        itemInCart.map((product) =>
          product.id === item.id
            ? { ...productExists, quantity: product.quantity + 1 }
            : product
        )
      );
    } else {
      setItemInCart([...itemInCart, { ...item, quantity: 1 }]);
    }
  };
  const removeFromCart = (product) => {
    setItemInCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };
  return (
    <>
      <div className="container ">
        <div className="row mt-5 ">
          <div className="col-6 ">
            <h3>Productos disponibles:</h3>
            {groceriesList.map((item) => (
              <List key={item.id} item={item} clickToAdd={addProduct} />
            ))}
          </div>
          <div className="col-6 ">
            <h3>Carrito:</h3>
            {itemInCart.map((item, index) => (
              <Cart key={index} item={item} clickToDelete={removeFromCart} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
