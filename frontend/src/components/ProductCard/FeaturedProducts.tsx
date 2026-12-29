import { products } from "../../data/products";
import { ProductCard } from "./ProductCard";

type FeaturedProductsProps = {
  handleAddToCart: (productId: number) => void;
};

export function FeaturedProducts(props: FeaturedProductsProps) {
  return (
    <div className="productcard-container">
      <h2>Featured Products.</h2>
      {products.map((item) => (
        <ProductCard
          handleAddToCart={props.handleAddToCart}
          product={item}
          key={item.id}
        />
      ))}
    </div>
  );
}
