import { React } from "react";

const Cart = ({cart, removeFromTable, increaseQty, decreaseQty}) => {
     const total = cart.reduce((sum, item) => sum+item.price* item.quantity, 0)

     return(
     <div style={{marginTop:"30px",  backgroundColor: "#9397e6aa", borderRadius: "4px"}}>
        <h2>Cart items</h2>

        {cart.length ===0 ?(
            <p>No items in cart</p>
        ) : (
            <table border={1} width="100%">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {cart.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.title}</td>
                            <td>{item.price}</td>
                            <td>
                                <button
                                onClick={() => decreaseQty(item.id)}
                                disabled={item.quantity===1}
                                style={{marginRight:"5px", background: "red"}}>
                                    -

                                </button>
                                {item.quantity}
                                <button
                                onClick={() => increaseQty(item.id)}
                                style={{marginLeft: "5px", background: "green"}}>
                                    +

                                </button>
                            </td>
                            <td>${item.price * item.quantity}</td>
                            <td>
                                <button
                                onClick={()=> removeFromTable(item.id)}
                                style={{
                                    backgroundColor: "red",
                                    color:"fff",
                                    padding:"5px, 10px",
                                    borderRadius:"5px",
                                    border:"none",
                                    cursor:"pointer"
                                }}
                                >
                                    Delete

                                </button>
                            </td>
                        </tr>

                        
                    ))}
                </tbody>

            </table>
        )} 

        <h3 style={{marginTop:"20px"}}>Grand total: ${total}</h3>
     </div>)
}
export default Cart