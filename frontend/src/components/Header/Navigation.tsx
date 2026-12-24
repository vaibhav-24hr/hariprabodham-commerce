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

// **Return JSX and export
export default function Navigation() {
  return (
    <nav>
      <ul>
        {navigationItems.map((item) => (
          <li key={item.path}>
            <a href={item.path}>{item.label}</a>
          </li>
        ))}
        {/* <li onClick={}>{navigationItems.}</li> */}
      </ul>
    </nav>
  );
}
