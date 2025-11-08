import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
const Product = () => {
  //   const { id } = useParams();
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/  `)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);
  if (loading) return <p>Loading Product Details...</p>;
  if (error) return <p>Error :{error}</p>;

  return (
    <div>
      <h1>product List</h1>
      <div>
        {" "}
        {product.map((product) => (
          <div key={product.id}>
            <h2>{product.title}</h2>
            <p>
              <strong>${product.price}</strong>
            </p>
            <Link to={`/ProductDetails/${product.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Product;
