import { useContext } from "react";
import type { Coffee } from "../../models/coffeeModel";
import { ToggleThemeContext } from "../../contexts/ToggleThemeContext/ToggleThemeContext";
import { formatCurrency } from "../../utils/formatCurrency";
import { Link } from "react-router-dom";
import { CoffeeContext } from "../../contexts/CartContext/CoffeeContext";
import Button from "../Button/Button";

interface CoffeItemProps {
  coffee: Coffee;
}

function CoffeeItem({ coffee }: CoffeItemProps) {
  const { theme } = useContext(ToggleThemeContext);
  const { addCoffeeToCart } = useContext(CoffeeContext);

  return (
    <div
      style={{
        border: theme === "dark" ? "1px solid grey" : "1px solid transparent",
      }}
      className="rounded-lg shadow-lg overflow-hidden"
    >
      <Link to={`/coffees/${coffee.id}`}>
        <div
          className="h-100 text-center bg-cover bg-center object-contain "
          style={{
            backgroundImage: `url(${coffee.imageUrl})`,
          }}
        />
      </Link>
      <div>
        <div className="p-3">
          <h3 className="font-bold text-lg">{coffee.originRegion}</h3>
          <p className="italic text-sm text-stone-500 pb-2">
            {coffee.originCountry}
          </p>
          <div className="w-20 border border-b-gray-400"></div>
          <p className="pt-2 font-bold">{formatCurrency(coffee.price)}</p>
        </div>

        <div className="flex justify-center items-center m-3 text-lg ">
          {/* <button className="bg-amber-200 w-25 h-10 rounded-lg font-semibold font-sans">
            Add
          </button> */}
          <Button
            disabled={coffee.inCart}
            onBtnClick={() => {
              addCoffeeToCart(coffee);
            }}
          >
            {coffee.inCart ? (
              "Added"
            ) : (
              <i className="fa-solid fa-cart-arrow-down"></i>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default CoffeeItem;
