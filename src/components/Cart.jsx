import React from "react";

const Cart = ({ item, clickToDelete }) => {
  return (
    <>
      <div
        className="list-group flex-column"
        onClick={() => clickToDelete(item)}
      >
        <a href="#" className="list-group-item list-group-item-action w-75">
          <i className="bi bi-dash-circle"></i> <strong>{item.name}</strong>{" "}
          (Cant: {item.quantity}) ($
          {item.unitPrice} c/u)
        </a>
      </div>
    </>
  );
};

export default Cart;
