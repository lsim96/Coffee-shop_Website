import { useForm, type SubmitHandler } from "react-hook-form";
import type { Coffee } from "../../models/coffeeModel";
import { usePostCoffee } from "../../hooks/queries/useCoffeesQuery";
import { ToggleThemeContext } from "../../contexts/ToggleThemeContext/ToggleThemeContext";
import { useContext } from "react";
import Button from "../../components/Button/Button";
import { useNavigate } from "react-router-dom";

type FormFields = Omit<Coffee, "id" | "createAt" | "tasteProfile"> & {
  tasteProfile: string;
};

function CreateCoffeePage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormFields>();

  const { theme } = useContext(ToggleThemeContext);
  const { mutate: createCoffee } = usePostCoffee();

  const navigate = useNavigate();

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    console.log(data);

    const payload = {
      ...data,
      tasteProfile: data.tasteProfile.split(",").map((t) => t.trim()),
    };

    navigate("/");
    createCoffee(payload);
  };

  return (
    <div className="flex items-center justify-center">
      <form
        className="flex flex-col border-2 rounded-2xl m-10 text-center lg:w-130 overflow-hidden italic"
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* Origin Country */}
        <div className="form-details mt-6">
          <label htmlFor="originCountry">Origin Country: </label>
          <input
            className="outline-none border-2 rounded-2xl lg:w-75 p-2 m-1 font-mono"
            type="text"
            id="originCountry"
            {...register("originCountry", {
              required: true,
            })}
          />
          {errors.originCountry && (
            <div className="text-red-600">Country of origin is required!</div>
          )}
        </div>

        {/* Origin Region */}

        <div className="form-details">
          <label htmlFor="originRegion">Origin Region: </label>
          <input
            className="outline-none border-2 rounded-2xl lg:w-75 p-2 m-1 font-mono"
            type="text"
            id="originRegion"
            {...register("originRegion", {
              required: true,
            })}
          />
          {errors.originRegion && (
            <div className="text-red-600">
              Region of the coffee is required!
            </div>
          )}
        </div>

        {/* Variety */}
        <div className="form-details">
          <label htmlFor="variety">Variety: </label>
          <input
            className="outline-none border-2 rounded-2xl lg:w-75 p-2 m-1 font-mono"
            type="text"
            id="variety"
            {...register("variety", {
              required: true,
            })}
          />
          {errors.variety && (
            <div className="text-red-600">Variety is required!</div>
          )}
        </div>

        {/* Altitude */}
        <div className="form-details">
          <label htmlFor="altitude">Altitude: </label>
          <input
            className="outline-none border-2 rounded-2xl lg:w-75 p-2 m-1 font-mono"
            type="number"
            id="altitude"
            {...register("altitude", {
              required: true,
              min: 500,
            })}
          />
          {errors.altitude && (
            <div className="text-red-600">Altitude in meters is required!</div>
          )}
        </div>

        {/* {Price} */}
        <div className="form-details">
          <label htmlFor="price">Price: </label>
          <input
            className="outline-none border-2 rounded-2xl lg:w-75 p-2 m-1 font-mono"
            type="number"
            id="price"
            {...register("price", {
              required: true,
              min: 1,
            })}
          />
          {errors.price && (
            <div className="text-red-600">Price is required!</div>
          )}
        </div>

        {/* Taste Profile */}

        <div className="form-details">
          <label htmlFor="tasteProfile">Taste Profile: </label>
          <input
            className="outline-none border-2 rounded-2xl lg:w-75 p-2 m-1 font-mono"
            type="text"
            id="tasteProfile"
            {...register("tasteProfile", {
              required: true,
            })}
          />
          {errors.tasteProfile && (
            <div className="text-red-600">Taste('s') is required!</div>
          )}
        </div>

        {/* {Image Url} */}
        <div className="form-details">
          <label htmlFor="imageUrl">Image URL: </label>
          <input
            className="outline-none border-2 rounded-2xl lg:w-75 p-2 m-1 font-mono"
            type="url"
            id="imageUrl"
            {...register("imageUrl", {
              required: true,
            })}
          />
          {errors.imageUrl && (
            <div className="text-red-600">Image url is required!</div>
          )}
        </div>

        {/* Roast Options */}
        <div className="flex align-center justify-between">
          <div className="flex flex-col p-2 m-2">
            <label htmlFor="roastOptions">Roast: </label>
            <select
              style={{
                backgroundColor: theme === "dark" ? "#333" : "#fff",
              }}
              className="outline-none border-2 rounded-2xl hover:cursor-pointer p-2 m-1"
              id="roastOptions"
              {...register("roast", {
                required: true,
              })}
            >
              <option value="1">Easy</option>
              <option value="2">Medium</option>
              <option value="3">Hard</option>
            </select>
          </div>

          {/* Process Options */}
          <div className="flex flex-col p-2 m-2">
            <label htmlFor="processOptions">Process: </label>
            <select
              style={{
                backgroundColor: theme === "dark" ? "#333" : "#fff",
              }}
              className="outline-none border-2 rounded-2xl hover:cursor-pointer p-2 m-1"
              id="processOptions"
              {...register("process", {
                required: true,
              })}
            >
              <option value="1">Natural</option>
              <option value="2">Washed</option>
              <option value="3">Sweetened</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-center mb-6">
          <Button type="submit">Submit</Button>
        </div>
      </form>
    </div>
  );
}

export default CreateCoffeePage;
