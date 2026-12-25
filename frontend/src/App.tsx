import { AnnouncementBar } from "./components/AnnouncementBar/AnnouncementBar";
import Header from "./components/Header/Header";

function App() {
  return (
    <>
      <AnnouncementBar
        backgroundColor="#164438"
        textColor="#ffffff"
        message="Free Shipping on the way."
      />
      <Header />
    </>
  );
}

export default App;
