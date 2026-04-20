import { useEffect, useMemo, useState } from "react";
import type { Coffee } from "../../models/coffeeModel";
import { CoffeeContext } from "./CoffeeContext";

import { useCoffees } from "../../hooks/queries/useCoffeesQuery";

export function CoffeeProvider({ children }: { children: React.ReactNode }) {
  const [cartState, setCartState] = useState<
    Record<string, { inCart: boolean; quantity: number }>
  >({});

  const { data: coffees = [], isLoading, error } = useCoffees();

  const coffeesInCart = useMemo(
    () =>
      coffees.map((coffee) => ({
        ...coffee,
        inCart: cartState[coffee.id]?.inCart ?? false,
        quantity: cartState[coffee.id]?.quantity ?? 0,
      })),
    [coffees, cartState],
  );

  useEffect(() => {
    console.log(cartState);
  }, [cartState]);

  const addCoffeeToCart = (selectedCoffee: Coffee) => {
    setCartState((prev) => ({
      ...prev,
      [selectedCoffee.id]: {
        ...prev[selectedCoffee.id],
        inCart: true,
        quantity: 1,
      },
    }));
  };

  const removeCoffeeFromCart = (selectedCoffee: Coffee) => {
    setCartState((prev) => ({
      ...prev,
      [selectedCoffee.id]: {
        ...prev[selectedCoffee.id],
        inCart: false,
        quantity: 0,
      },
    }));
  };

  const addCoffeeQuantity = (selectedCoffee: Coffee) => {
    setCartState((prev) => ({
      ...prev,
      [selectedCoffee.id]: {
        ...prev[selectedCoffee.id],
        quantity: prev[selectedCoffee.id].quantity + 1,
      },
    }));
  };

  const removeCoffeeQuantity = (selectedCoffee: Coffee) => {
    setCartState((prev) => ({
      ...prev,
      [selectedCoffee.id]: {
        ...prev[selectedCoffee.id],
        quantity: prev[selectedCoffee.id].quantity - 1,
      },
    }));
  };

  const getCoffeesInCart = () =>
    coffeesInCart.filter((coffee) => coffee.inCart);

  return (
    <CoffeeContext
      value={{
        coffees: coffeesInCart,
        isLoading,
        error,
        addCoffeeToCart,
        removeCoffeeFromCart,
        addCoffeeQuantity,
        removeCoffeeQuantity,
        getCoffeesInCart,
      }}
    >
      {children}
    </CoffeeContext>
  );
}
