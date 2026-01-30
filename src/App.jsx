import { useState } from "react";
import Form from "./components/Form"; 
import Products from "./components/Products";
export default function App() {

  const [productList, setProductList] = useState([]);

  const addProductHandler = (newProduct) => {
    setProductList([...productList, newProduct]);
  };

  return (
      <div className="container">
        
        <Form onAdd={addProductHandler} />

        <Products myProducts={productList} />
      </div>
  );
}