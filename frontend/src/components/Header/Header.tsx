import "./Header.css";
import { HeaderAction } from "./HeaderAction";
import Navigation from "./Navigation";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";

type HeaderProps = {
  totalQuantity: number;
  handleOpenCart: () => void;
};
export default function Header(props: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === "Escape" && isMenuOpen === true) {
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  }

  return (
    <header className="header" onKeyDown={handleKeyDown}>
      <button
        ref={menuButtonRef}
        aria-controls="main-navigation"
        type="button"
        className="menu-toggle"
        aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen((prev) => !prev)}
      >
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
      <h1>Hariprabodham Pharma</h1>
      <Navigation isMenuOpen={isMenuOpen} />
      <HeaderAction
        totalQuantity={props.totalQuantity}
        handleOpenCart={props.handleOpenCart}
      />
    </header>
  );
}
