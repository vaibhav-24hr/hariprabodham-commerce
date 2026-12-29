import { Search, User, ShoppingCart } from "lucide-react";

type HeaderActionProps = {
  totalQuantity: number;
  handleOpenCart: () => void;
};

export function HeaderAction(props: HeaderActionProps) {
  return (
    <div className="header-action">
      <button type="button" aria-label="Search products">
        <Search size={22} strokeWidth={1.8} />
      </button>
      <button type="button" aria-label="User Profile">
        <User size={22} strokeWidth={1.8} />
      </button>
      <button
        onClick={props.handleOpenCart}
        type="button"
        aria-label={`Your Cart ${props.totalQuantity}`}
      >
        <ShoppingCart size={22} strokeWidth={1.8} />
        <span hidden={props.totalQuantity === 0}>{props.totalQuantity}</span>
      </button>
    </div>
  );
}
