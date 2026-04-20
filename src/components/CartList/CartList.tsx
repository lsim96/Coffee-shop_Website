import { useContext } from "react";
import { CoffeeContext } from "../../contexts/CartContext/CoffeeContext";
import CartItem from "../CartItem/CartItem";
import { formatCurrency } from "../../utils/formatCurrency";
import Button from "../Button/Button";

function CartList() {
  const { getCoffeesInCart } = useContext(CoffeeContext);

  const cartCoffees = getCoffeesInCart();

  const total = getCoffeesInCart().reduce(
    (acc, coffees) => acc + coffees.price * coffees.quantity,
    0,
  );

  return (
    <div className="m-5">
      {cartCoffees.map((coffee) => (
        <CartItem key={coffee.id} coffee={coffee} />
      ))}

      {cartCoffees.length > 0 && (
        <div className="flex justify-center items-center italic mt-10">
          Total: {formatCurrency(total)}
          <Button style={{ marginLeft: "10px" }}>Checkout</Button>
        </div>
      )}
    </div>
  );
}

export default CartList;
