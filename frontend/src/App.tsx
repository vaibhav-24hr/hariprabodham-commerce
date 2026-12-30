import { useState } from "react";
import { AnnouncementBar } from "./components/AnnouncementBar/AnnouncementBar";
import Header from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { FeaturedProducts } from "./components/ProductCard/FeaturedProducts";
import type { CartItem } from "../src/types/cart";
import { Cart } from "./components/Cart/Cart";

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  // To sum total quantity in cart to display
  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  // To render Cart COmponent when click no cart
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Increase quantity from Cart
  function handleAddToCart(productId: number) {
    const existingItem = cartItems.find((e) => e.productId === productId);

    // Checking Cart item with id and update cart item
    if (existingItem === undefined) {
      setCartItems([...cartItems, { productId: productId, quantity: 1 }]);
    } else {
      const updatedCart = cartItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      );
      setCartItems(updatedCart);
    }
  }

  // Decrease quantity from Cart
  function handleDecreaseToCart(productId: number) {
    const existingItem = cartItems.find((e) => e.productId === productId);

    if (existingItem === undefined) {
      return;
    } else {
      if (productId === existingItem.productId && existingItem.quantity > 1) {
        const updatedCart = cartItems.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        );

        setCartItems(updatedCart);
      }
    }
  }

  // Remove entire Product from Cart
  function handleRemoveFromCart(productId: number) {
    const updatedCart = cartItems.filter(
      (item) => productId !== item.productId,
    );
    setCartItems(updatedCart);
  }

  function clearCart() {
    setCartItems([]);
  }

  function handleOpenCart() {
    setIsCartOpen(true);
  }

  function handleCloseCart() {
    setIsCartOpen(false);
  }

  return (
    <>
      <AnnouncementBar
        backgroundColor="#164438"
        textColor="#ffffff"
        message="Free Shipping on the way."
      />
      <Header handleOpenCart={handleOpenCart} totalQuantity={totalQuantity} />
      <Hero />
      <FeaturedProducts handleAddToCart={handleAddToCart} />
      {isCartOpen && (
        <Cart
          handleCloseCart={handleCloseCart}
          cartItems={cartItems}
          handleAddToCart={handleAddToCart}
          handleDecreaseToCart={handleDecreaseToCart}
          handleRemoveFromCart={handleRemoveFromCart}
          clearCart={clearCart}
        />
      )}
    </>
  );
}

export default App;
