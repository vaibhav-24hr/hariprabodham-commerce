import { useState } from "react";
import { AnnouncementBar } from "./components/AnnouncementBar/AnnouncementBar";
import Header from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { FeaturedProducts } from "./components/ProductCard/FeaturedProducts";
import type { CartItem } from "../src/types/cart";

function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  console.log(cartItems);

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
    console.log(existingItem);
  }

  return (
    <>
      <AnnouncementBar
        backgroundColor="#164438"
        textColor="#ffffff"
        message="Free Shipping on the way."
      />
      <Header />
      <Hero />
      <FeaturedProducts handleAddToCart={handleAddToCart} />
    </>
  );
}

export default App;
