import { NavLink } from "react-router-dom";

function NavBar() {
  const navItems = [
    { path: "/coffees/add", label: "Add-Coffee" },
    { path: "/coffees/blog", label: "Blog" },
  ];

  return (
    <div>
      <div>
        <ul className="flex">
          {navItems.map((item) => (
            <li key={item.path} className="text-sm sm:text-xl p-2">
              <NavLink to={item.path}>{item.label}</NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default NavBar;
