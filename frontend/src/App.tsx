import { AnnouncementBar } from "./components/AnnouncementBar/AnnouncementBar";
import Header from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { FeaturedProducts } from "./components/ProductCard/FeaturedProducts";

function App() {
  return (
    <>
      <AnnouncementBar
        backgroundColor="#164438"
        textColor="#ffffff"
        message="Free Shipping on the way."
      />
      <Header />
      <Hero />
      <FeaturedProducts />
    </>
  );
}

export default App;
