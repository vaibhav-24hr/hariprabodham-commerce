import type { Product } from "../../types/product";
import "./ProductCard.css";
type ProductCardProps = {
  product: Product;
  handleAddToCart: (productId: number) => void;
};

export function ProductCard(props: ProductCardProps) {
  return (
    <div className="product-cards">
      <img src={props.product.imageUrl} alt={props.product.name} />
      <h3>{props.product.name}</h3>
      <p>{props.product.description}</p>
      <b> ${(props.product.priceInCents / 100).toFixed(2)}</b>
      <button
        disabled={!props.product.inStock}
        onClick={() => props.handleAddToCart(props.product.id)}
      >
        {props.product.inStock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
}
