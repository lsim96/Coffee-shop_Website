import { createContext } from "react";
import type { Coffee } from "../../models/coffeeModel";

interface CoffeeContextInterface {
  coffees: Coffee[];
  isLoading: boolean;
  error: Error | null;
  addCoffeeToCart: (selectedCoffee: Coffee) => void;
  removeCoffeeFromCart: (selectedCoffee: Coffee) => void;
  addCoffeeQuantity: (selectedCoffee: Coffee) => void;
  removeCoffeeQuantity: (selectedCoffee: Coffee) => void;
  getCoffeesInCart: () => Coffee[];
}

export const CoffeeContext = createContext<CoffeeContextInterface>({
  coffees: [],
  isLoading: false,
  error: null,
  addCoffeeToCart: () => {},
  removeCoffeeFromCart: () => {},
  addCoffeeQuantity: () => {},
  removeCoffeeQuantity: () => {},
  getCoffeesInCart: () => {
    return [];
  },
});
