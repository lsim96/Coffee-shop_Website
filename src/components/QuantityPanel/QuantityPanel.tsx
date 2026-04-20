import { useContext } from "react";
import { CoffeeContext } from "../../contexts/CartContext/CoffeeContext";
import type { Coffee } from "../../models/coffeeModel";
import Button from "../Button/Button";

interface QuantityPanelProps {
  coffee: Coffee;
}

function QuantityPanel({ coffee }: QuantityPanelProps) {
  const { removeCoffeeQuantity, addCoffeeQuantity } = useContext(CoffeeContext);

  return (
    <div className="flex m-2">
      <Button
        disabled={coffee.quantity === 1}
        onBtnClick={() => {
          removeCoffeeQuantity(coffee);
        }}
      >
        <i className="fa-solid fa-minus"></i>
      </Button>
      <div className="p-2">{coffee.quantity}</div>
      <Button onBtnClick={() => addCoffeeQuantity(coffee)}>
        <i className="fa-solid fa-plus"></i>
      </Button>
    </div>
  );
}

export default QuantityPanel;
