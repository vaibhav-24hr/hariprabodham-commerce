// **Imports

// **Types and static data

// *First — Define the TypeScript interface
interface NavigationItem {
  label: string;
  path: string;
}

// *Second — Create the navigation array
const navigationItems: NavigationItem[] = [
  { label: "Home", path: "/" },
  { label: "Shop", path: "/shop" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

//  **component function and logic
type NavigationProps = {
  isMenuOpen: boolean;
};

// **Return JSX and export
export default function Navigation(props: NavigationProps) {
  return (
    <nav
      id="main-navigation"
      className={props.isMenuOpen ? "navigation open" : "navigation"}
    >
      <ul>
        {navigationItems.map((item) => (
          <li key={item.path}>
            <a href={item.path}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
