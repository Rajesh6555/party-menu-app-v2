import React from "react";
import DishCard from "./DishCard";

export default function DishList({ dishes, onToggleSelect, selectedDishes, onViewIngredients }) {
  return (
    <div className="dish-list">
      {dishes.length === 0 ? (
        <p className="no-results">No dishes found in this category / filter.</p>
      ) : (
        dishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            isSelected={selectedDishes.includes(dish.id)}
            onToggleSelect={() => onToggleSelect(dish.id)}
            onViewIngredients={() => onViewIngredients(dish)}
          />
        ))
      )}
    </div>
  );
}
