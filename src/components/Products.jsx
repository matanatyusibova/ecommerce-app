import { React } from "react";

const Products = ({ products, addToTable}) => {
    if (!Array.isArray(products)) {
    return <p>Loading products...</p>;
  }
    return (
        <div style={{display: "flex", flexWrap: "wrap", gap: "20px"}}>
            {products.map((item) => (
            <div
            key={item.id}
            style={{
                width: "200px",
                border: "1px solid black",
                borderRadius: "10px",
                padding: "10px",
                textAlign: "center",
                backgroundColor: "#9397e6aa"
            }}
            >
                <img 
                src={item.thumbnail} 
                alt={item.title}
                width="100%"
                height={120}
                style={{objectFit: "cover", borderRadius: "8px"}} />
                <h3>{item.title}</h3>
                <p>${item.price}</p>

                <button onClick={() => addToTable(item)}
                style={{backgroundColor:"greenyellow"}}
                    
                    >Add to cart</button>

            </div>
            ))}

        </div>
    )
}
export default Products