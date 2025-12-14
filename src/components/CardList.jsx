import React, { useState } from "react";
import { cardConfig } from "../configs/cardconfig.js";
import "./CardList.css";

// Card Component (NO separate file)
function Card({ title, description, imageUrl }) {
  return (
    <div className="card">
      <img src={imageUrl} alt={title} className="card-image" />
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
      </div>
    </div>
  );
}

function CardList() {
  const [cards, setCards] = useState(cardConfig);

  return (
    <div className="card-list">
      {cards.map((item) => (
        <Card
          key={item.id}
          title={item.title}
          description={item.description}
          imageUrl={item.imageUrl}
        />
      ))}
    </div>
  );
}

export default CardList;
