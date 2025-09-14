import React from "react";

export default function Filters({
  categories,
  activeCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  vegChecked,
  onVegChange,
  nonVegChecked,
  onNonVegChange
}) {
  return (
    <div className="filters">
      <div className="tabs">
        {categories.map((c) => (
          <button
            key={c}
            className={`tab ${c === activeCategory ? "active" : ""}`}
            onClick={() => onCategoryChange(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="controls">
        <input
          type="text"
          placeholder="Search dishes..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <label className="check">
          <input
            type="checkbox"
            checked={vegChecked}
            onChange={(e) => onVegChange(e.target.checked)}
          />
          Veg
        </label>

        <label className="check">
          <input
            type="checkbox"
            checked={nonVegChecked}
            onChange={(e) => onNonVegChange(e.target.checked)}
          />
          Non-Veg
        </label>
      </div>
    </div>
  );
}
