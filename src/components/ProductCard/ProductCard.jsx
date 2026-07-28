import { useState } from "react";
import cls from "./ProductCard.module.scss";

const ProductCard = ({ id, title, images }) => {
  const [image] = useState(() => {
    const randomIndex = Math.floor(Math.random() * images.length);

    return images[randomIndex];
  });

  const handleBuy = () => {
    console.log("Product id:", id);
    console.log("Product title:", title);
  };

  return (
    <div className={cls.card}>
      <img
        className={cls.image}
        src={image}
        alt={title}
      />

      <div className={cls.content}>
        <h2 className={cls.title}>{title}</h2>

        <button
          className={cls.button}
          type="button"
          onClick={handleBuy}
        >
          Buy now
        </button>
      </div>
    </div>
  );
};

export default ProductCard;