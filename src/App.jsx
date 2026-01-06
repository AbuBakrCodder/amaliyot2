import { getProducts } from "./lib/request";
import { useQuery } from "@tanstack/react-query";

function App() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  console.log(data);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Xato: {error.message}</p>;

  return (
    <div>
      <h1 className="text-4xl text-center font-bold my-5">I am not a designer store</h1>
      <div className="flex flex-wrap items-center justify-center gap-5 p-5">
        {data.map((product) => (
          <div
            key={product.id}
            className="h-85 w-60 overflow-hidden rounded-2xl border transition-all hover:scale-105 hover:shadow-2xl"
          >
            <img className="h-50 w-full" src={product.img} alt="" />
            <div className="h-[50%] bg-gray-300 p-5 text-white">
              <h1 className="text-2xl font-bold">{product.title}</h1>
              <p className="text-sm font-semibold">{product.price} so'm</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
