import { useState, useEffect } from 'react'
import { GetProducts } from "./api/api";
import   Products from "./components/Products";
import  Cart  from "./components/Cart";

import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const[cart, setCart] = useState([])

  useEffect(() => {

    const fetchdata = async () => {
      const data = await GetProducts()
      console.log(data);
      
      setProducts(data)
    }
    fetchdata()

    const savedCart = JSON.parse(localStorage.getItem("cart"))
    if (savedCart) {
      setCart(savedCart)
      
    }
  }, [])
   
  const addToTable  =(item) => {
    const already = cart.some((p) => p.id === item.id)
    if (already) {
      alert("Bu mehsul artiq sebetde var")
      return
    }


    const newItem = {...item, quantity: 1 }
    const updateCart = [...cart, newItem]

    setCart(updateCart)

    localStorage.setItem("cart", JSON.stringify(updateCart))
    alert("Mehsul sebete elave olundu")
  }
  const removeFromTable = (id) => {
    const filtered = cart.filter((item) => item.id !== id);
    setCart(filtered);
    localStorage.setItem("cart", JSON.stringify(filtered));
    alert("Məhsul səbətdən silindi!");
  };
    const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // Quantity azaltmaq
  const decreaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  return (
    <>
    
    <div>
       <Cart 
      cart={cart}
      removeFromTable={removeFromTable}
      increaseQty={increaseQty}
      decreaseQty={decreaseQty}/>
      <hr />
      <h1>Products</h1>
      <Products products={products} addToTable={addToTable} />

     

    </div>
    
        
        
      
    </>
  )
}

export default App
