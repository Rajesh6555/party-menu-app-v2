import React, { useState, useMemo } from "react";
import { dishes as allDishes } from "./Data/mockdishes";
import Filters from "./components/Filters";
import DishList from "./components/DishList";
import IngredientModal from "./components/IngredientModal";
import "./App.css";

function App() {
  const categories = ["STARTER", "MAIN COURSE", "DESSERT", "SIDES"];
  const [selectedCategory, setSelectedCategory] = useState("STARTER");
  const [searchTerm, setSearchTerm] = useState("");
  const [vegChecked, setVegChecked] = useState(true);
  const [nonVegChecked, setNonVegChecked] = useState(true);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [currentDish, setCurrentDish] = useState(null);

  const filteredDishes = useMemo(() => {
    return allDishes.filter((dish) => {
      if (dish.mealType !== selectedCategory) return false;
      const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase());
      const typeMatch =
        (!vegChecked && !nonVegChecked) ||
        (vegChecked && dish.type === "VEG") ||
        (nonVegChecked && dish.type === "NON-VEG");
      return matchesSearch && typeMatch;
    });
  }, [selectedCategory, searchTerm, vegChecked, nonVegChecked]);

  const toggleSelectDish = (id) => {
    setSelectedDishes((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const countsByCategory = categories.reduce((acc, cat) => {
    acc[cat] = allDishes.filter(
      (d) => d.mealType === cat && selectedDishes.includes(d.id)
    ).length;
    return acc;
  }, {});

  const totalSelected = selectedDishes.length;

  return (
    <div className="app-container">
      <h1>Party Menu Selection</h1>

      <Filters
        categories={categories}
        activeCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        vegChecked={vegChecked}
        onVegChange={setVegChecked}
        nonVegChecked={nonVegChecked}
        onNonVegChange={setNonVegChecked}
      />

      <div className="content">
        <DishList
          dishes={filteredDishes}
          onToggleSelect={toggleSelectDish}
          selectedDishes={selectedDishes}
          onViewIngredients={setCurrentDish}
        />

        <div className="summary">
          <h3>Selected Summary</h3>
          <ul>
            {categories.map((c) => (
              <li key={c}>
                {c}: {countsByCategory[c] || 0}
              </li>
            ))}
          </ul>
          <p className="total">Total selected: {totalSelected}</p>
          <button className="continue">Continue</button>
        </div>
      </div>

      <IngredientModal dish={currentDish} onClose={() => setCurrentDish(null)} />
    </div>
  );
}

export default App;
