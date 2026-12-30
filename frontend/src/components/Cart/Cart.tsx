import { X, Plus, Minus } from "lucide-react";
import type { CartItem } from "../../types/cart";
import { products } from "../../data/products";

type CartProps = {
  handleCloseCart: () => void;
  cartItems: CartItem[];
  handleAddToCart: (productId: number) => void;
  handleDecreaseToCart: (productId: number) => void;
  handleRemoveFromCart: (productId: number) => void;
  clearCart: () => void;
};

export function Cart(props: CartProps) {
  const shoppingCart = props.cartItems.map((item) => {
    const product = products.find((product) => product.id === item.productId);
    if (product === undefined) {
      return { id: item.productId, unavailable: true };
    }
    return { ...product, quantity: item.quantity };
  });

  const subtotalInCents = shoppingCart.reduce((acc, item) => {
    if ("unavailable" in item) {
      return acc;
    } else {
      return acc + item.quantity * item.priceInCents;
    }
  }, 0);

  return (
    <>
      <h1>Shopping Cart </h1>
      <button aria-label="Close Your Cart" onClick={props.handleCloseCart}>
        <X>Close Cart</X>
      </button>
      <span hidden={props.cartItems.length !== 0}>Your Cart is Empty</span>
      {shoppingCart.map((item) => {
        if ("unavailable" in item) {
          return (
            <div key={item.id}>
              <button onClick={() => props.handleRemoveFromCart(item.id)}>
                Remove from Cart
              </button>
              <span>This product is no longer available</span>
            </div>
          );
        } else {
          return (
            <div key={item.id}>
              <span>{item?.name}</span>
              <span>${(item?.priceInCents / 100).toFixed(2)}</span>
              <button
                disabled={item?.quantity <= 1}
                aria-label={`decrease-qty-${item?.name}`}
                onClick={() => props.handleDecreaseToCart(item?.id)}
              >
                <Minus></Minus>
              </button>
              <span aria-label="quantity">Qty {item?.quantity}</span>
              <button
                disabled={item?.inStock === false}
                aria-label={`increase-qty-${item?.name}`}
                onClick={() => props.handleAddToCart(item?.id)}
              >
                <Plus></Plus>
              </button>
              <button onClick={() => props.handleRemoveFromCart(item.id)}>
                Remove
              </button>
            </div>
          );
        }
      })}
      <span>Total price: ${(subtotalInCents / 100).toFixed(2)}</span>
      <button
        aria-label="clear-cart"
        disabled={shoppingCart.length === 0}
        onClick={props.clearCart}
      >
        Clear Cart
      </button>
    </>
  );
}
