import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Product.css";

const Product = () => {
  const [products, setProducts] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading Products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="product-list">
      {products.map((item) => (
        <div className="product-card" key={item.id}>
          <img src={item.image} alt={item.title} />
          <h3>{item.title}</h3>
          <p>${item.price}</p>
          <Link to={`/ProductDetails/${item.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  );
};

export default Product;


// You forgot to import useEffect. Without this, React doesn’t know what useEffect is, and your code will crash.
// useEffect lets you run side effects like fetching data after the component renders.
// This gets the id from the URL.
// For example, if the URL is /ProductDetails/5, then id = "5".
// We’ll use that id in the API link.
// This creates a state variable product (starts as null) to store the fetched product data.
// This helps show a “Loading…” message before the data arrives.
// This helps handle any network errors (e.g., API fails or bad URL).
// useEffect runs after the component first loads (or whenever id changes).
// fetch(...) makes a network request to get data for that id.
// Checks if the response from the server was OK (status 200–299).
// If not, it throws an error that gets caught later.
// Then it converts the response to JSON (JavaScript object).
// When the JSON is ready, we:
// store it in product
// stop showing the loading spinner (setLoading(false))
// If any step fails, this runs.
// It saves the error message in error state and stops loading.
// If something went wrong, show the error message.
// Once loading is done and there’s no error, show the product info on the page.