import { products } from "../../data/products";
import { ProductCard } from "./ProductCard";

export function FeaturedProducts() {
  return (
    <div className="productcard-container">
      <h2>Featured Products.</h2>
      {products.map((item) => (
        <ProductCard product={item} key={item.id} />
      ))}
    </div>
  );
}
