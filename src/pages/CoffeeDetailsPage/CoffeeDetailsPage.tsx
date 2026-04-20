import { useParams } from "react-router-dom";
import CoffeeDetailsPanel from "../../components/CoffeeDetailsPanel/CoffeeDetailsPanel";
import { useCoffee } from "../../hooks/queries/useCoffeesQuery";

function CoffeeDetailsPage() {
  const { id } = useParams<{ id: string }>();

  const { data: coffee, isLoading, error } = useCoffee(id as string);

  if (isLoading) return <div className="response-messages">Loading...</div>;
  if (error)
    return <div className="response-messages">Error: {error.message}</div>;
  if (!coffee) return <div className="response-messages">No coffee found!</div>;

  console.log(coffee);

  return <CoffeeDetailsPanel coffee={coffee} />;
}

export default CoffeeDetailsPage;
