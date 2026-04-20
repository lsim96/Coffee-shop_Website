import { useContext } from "react";
import CoffeeItem from "../../components/CoffeeItem/CoffeeItem";
import { CoffeeContext } from "../../contexts/CartContext/CoffeeContext";

function HomePage() {
  const { coffees, isLoading, error } = useContext(CoffeeContext);

  if (isLoading) return <div className="response-messages">Loading...</div>;
  if (error)
    return <div className="response-messages">Error: {error.message}</div>;
  if (!coffees)
    return <div className="response-messages">No coffees found!</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-12 p-11">
      {coffees.map((coffee) => (
        <CoffeeItem key={coffee.id} coffee={coffee} />
      ))}
    </div>
  );
}

export default HomePage;
