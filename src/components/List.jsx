import React from "react";

const List = ({ item, clickToAdd }) => {
  return (
    <>
      <div className="list-group flex-column" onClick={() => clickToAdd(item)}>
        <a href="#" className="list-group-item list-group-item-action w-75">
          <i className="bi bi-plus-circle me-1"></i>{" "}
          <strong>{item.name}</strong> ($
          {item.unitPrice} c/u)
        </a>
      </div>
    </>
  );
};

export default List;
