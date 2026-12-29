import { X } from "lucide-react";
import type { CartItem } from "../../types/cart";
import { products } from "../../data/products";

type CartProps = {
  handleCloseCart: () => void;
  cartItems: CartItem[];
};

export function Cart(props: CartProps) {
  const shoppingCart = props.cartItems.map((item) => {
    const product = products.find((product) => product.id === item.productId);
    if (product === undefined) {
      return null;
    }
    return { ...product, quantity: item.quantity };
  });

  console.log(shoppingCart);
  return (
    <>
      <h1>Shopping Cart </h1>
      <button aria-label="Close Your Cart" onClick={props.handleCloseCart}>
        <X>Close Cart</X>
      </button>
      <span hidden={props.cartItems.length !== 0}>Your Cart is Empty</span>
    </>
  );
}
