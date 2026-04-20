import { useContext } from "react";
import type { Coffee } from "../../models/coffeeModel";
import { CoffeeContext } from "../../contexts/CartContext/CoffeeContext";
import QuantityPanel from "../QuantityPanel/QuantityPanel";
import Button from "../Button/Button";
import { formatCurrency } from "../../utils/formatCurrency";

interface CartItemProps {
  coffee: Coffee;
}

function CartItem({ coffee }: CartItemProps) {
  const { removeCoffeeFromCart } = useContext(CoffeeContext);

  return (
    <li className="flex justify-between p-2 border rounded-2xl m-2 overflow-hidden">
      <div
        className="flex items-center rounded-2xl bg-cover bg-center object-contain w-35 text-center"
        style={{
          backgroundImage: `url(${coffee.imageUrl})`,
        }}
      >
        <h3 className="p-2">{coffee.originRegion}</h3>
      </div>
      <span className="flex justify-around items-center">
        {formatCurrency(coffee.price * coffee.quantity)}
        <QuantityPanel coffee={coffee} />
        <Button
          style={{ backgroundColor: "#FF3737" }}
          onBtnClick={() => removeCoffeeFromCart(coffee)}
        >
          <i className="fa-solid fa-xmark"></i>
        </Button>
      </span>
    </li>
  );
}

export default CartItem;
