import ProductCard from "../ProductCard/ProductCard";
import cls from "./ProductList.module.scss";

const ProductList = ({ products, images }) => {
  return (
    <div className={cls.list}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          title={product.title}
          images={images}
        />
      ))}
    </div>
  );
};

export default ProductList;