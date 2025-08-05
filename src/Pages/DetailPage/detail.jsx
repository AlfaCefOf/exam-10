import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./detail.css";

function ProductSingle() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      try {
        const response = await fetch(
          `https://api.escuelajs.co/api/v1/products/${id}`
        );
        const result = await response.json();
        setProduct(result);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (!product) {
  return (
    <div className="loader-wrapper">
      <div className="custom-loader"></div>
    </div>
  );
}


  return (
    <div className="single-product">
      <h2>{product.title}</h2>
      <img src={product.images?.[0]} alt={product.title} />
      <p>{product.description}</p>
      <p>
        <strong>Price:</strong> ${product.price}
      </p>
    </div>
  );
}

export default ProductSingle;
