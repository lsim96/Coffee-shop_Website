import type { Coffee } from "../../models/coffeeModel";

interface CoffeeItemProps {
  coffee: Coffee;
}

function CoffeeDetailsPanel({ coffee }: CoffeeItemProps) {
  return (
    <div className="flex justify-center items-center h-screen">
      <div
        style={{ backgroundImage: `url(${coffee.imageUrl})` }}
        className=" flex justify-center items-center h-125 w-100 rounded-4xl text-center bg-cover bg-center object-contain"
      >
        <div className="text-white ">
          <h3 className="italic text-2xl mb-4 font-bold">
            {coffee.originCountry}
          </h3>
          <p className="details-p">Price: ${coffee.price}</p>
          <p className="details-p">Process: {coffee.process}</p>
          <p className="details-p">Date of roast: {coffee.roastDate}</p>
        </div>
      </div>
    </div>
  );
}

export default CoffeeDetailsPanel;
