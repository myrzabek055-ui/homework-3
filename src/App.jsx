import ProductList from "./components/ProductList/ProductList";
import { products } from "./data/Product";

import iphoneImage from "./assets/product-1.jpg";
import samsungImage from "./assets/product-2.jpg";
import macbookImage from "./assets/product-3.jpg";
import airpodsImage from "./assets/product-4.jpg";
import watchImage from "./assets/product-5.jpg";
import ipadImage from "./assets/product-6.jpg";

import "./App.scss";

const App = () => {
  const images = [
  iphoneImage,
  samsungImage,
  macbookImage,
  airpodsImage,
  watchImage,
  ipadImage,
];

  return (
    <main className="shop">
      <div className="container">
        <h1 className="shop__title">Internet Shop</h1>

        <ProductList
          products={products}
          images={images}
        />
      </div>
    </main>
  );
};

export default App;