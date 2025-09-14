import React from "react";

export default function DishCard({ dish, isSelected, onToggleSelect, onViewIngredients }) {
  return (
    <div className={`dish-card ${isSelected ? "selected" : ""}`}>
      <img src={dish.image || "https://placehold.co/300x200"} alt={dish.name} />
      <div className="dish-info">
        <h4>{dish.name}</h4>
        <p className="desc">{dish.description}</p>
        <div className="card-actions">
          <button onClick={onToggleSelect}>
            {isSelected ? "Remove" : "Add"}
          </button>
          <button className="ingredients" onClick={onViewIngredients}>
            Ingredients
          </button>
        </div>
      </div>
    </div>
  );
}
