import { Link, NavLink } from "react-router-dom";
import NavBar from "../../components/NavBar/NavBar";
import ToggleThemeButton from "../../components/ToggleThemeButton/ToggleThemeButton";
import { ShoppingCart } from "lucide-react";
import { useContext } from "react";
import { ToggleThemeContext } from "../../contexts/ToggleThemeContext/ToggleThemeContext";
import { CoffeeContext } from "../../contexts/CartContext/CoffeeContext";

function Header() {
  const { theme } = useContext(ToggleThemeContext);
  const { getCoffeesInCart } = useContext(CoffeeContext);

  const cartCount = getCoffeesInCart().reduce(
    (acc, coff) => acc + coff.quantity,
    0,
  );

  return (
    <header className="h-16 border-b border-gray-400 flex justify-between pb-1">
      <div className="flex h-full pl-8 ">
        <Link to="/" className="flex items-center">
          <i className="fa-solid fa-mug-saucer text-xl"></i>
          <h1 className="text-2xl ml-2 font-sans italic">Coffeera</h1>
        </Link>
      </div>
      <div className="flex items-center ">
        <NavBar />
      </div>
      {/* <div className="flex pr-8 text-sm"></div> */}
      <ToggleThemeButton />

      <div className="flex justify-center items-center mt-2 mr-12">
        <NavLink to={"/cart"}>
          <button
            className="relative cursor-pointer"
            style={{
              border: theme === "dark" ? "1px solid white" : "1px solid black",
              borderRadius: "100px",
            }}
          >
            <ShoppingCart className="h-5 w-5 m-1.5 p-0.5 md:h-8 md:w-8 md:m-2 md:p-1" />
            <div
              className="bg-[#FF3737] rounded-full absolute flex justify-center items-center w-3 h-3 top-7 right-1 md:top-9 md:right-0.5 md:w-5 md:h-5  "
              style={{
                transform: "translate(25%, -25%)",
              }}
            >
              {cartCount > 0 && cartCount}
            </div>
          </button>
        </NavLink>
      </div>
    </header>
  );
}

export default Header;
