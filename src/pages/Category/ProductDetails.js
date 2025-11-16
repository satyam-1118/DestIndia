// import { useParams } from 'react-router-dom';

// function ProductDetails() {
//   const { id } = useParams();
//   const product = mockProducts.find((p) => p.id === parseInt(id));

//   if (!product) return <p>Product not found.</p>;

//   return (
//     <div>
//       <h1>{product.title}</h1>
//       <img src={product.images[0]} alt={product.title} />
//       <p>{product.description}</p>
//       <p>Price: ₹{product.price}</p>
//     </div>
//   );
// }

// export default ProductDetails;


import React from "react";
import { useParams } from "react-router-dom";
import mockProducts from "../../data/mockProducts";

const ProductDetails = () => {
  const { id } = useParams();
  const product = mockProducts.find((item) => item.id === Number(id));

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div>
      <h2>{product.name}</h2>
      <img src={product.image} alt={product.name} />
      <p>{product.description}</p>
      <h3>Price: ₹{product.price}</h3>
    </div>
  );
};

export default ProductDetails;