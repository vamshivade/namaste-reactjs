import { useEffect, useState } from "react";

const useFetchProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setloading] = useState(true);

  const fetchProducts = async () => {
    try {
      const data = await fetch("https://dummyjson.com/products?limit=200");
      const json = await data.json();
      setProducts(json.products);
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { products, loading };
};

export default useFetchProducts;
