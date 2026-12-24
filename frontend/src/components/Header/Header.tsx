import "./Header.css";
import { HeaderAction } from "./HeaderActions";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="header">
      <h1>Hariprabodham Pharma</h1>
      <Navigation />
      <HeaderAction />
    </header>
  );
}
