import "./Header.css";
import { HeaderAction } from "./HeaderAction";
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
