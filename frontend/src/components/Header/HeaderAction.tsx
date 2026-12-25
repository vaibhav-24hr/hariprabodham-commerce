import { Search, User, ShoppingCart } from "lucide-react";
export function HeaderAction() {
  return (
    <div className="header-action">
      <button type="button" aria-label="Search products">
        <Search size={22} strokeWidth={1.8} />
      </button>
      <button type="button" aria-label="User Profile">
        <User size={22} strokeWidth={1.8} />
      </button>
      <button type="button" aria-label="Your Cart">
        <ShoppingCart size={22} strokeWidth={1.8} />
      </button>
    </div>
  );
}
