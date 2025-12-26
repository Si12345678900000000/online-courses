import { useState, useEffect } from "react";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(storedCart);
  }, []);

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalItems = cartItems.length;
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="p-6 max-w-4xl mx-auto bg-[#F5F1E6] rounded-3xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {totalItems === 0 ? (
        <p className="text-[#8B6E4E]">Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-4 p-4 bg-[#EFE6D0] rounded-3xl shadow-sm hover:shadow-md transition"
            >
              <div>
                <p className="font-semibold text-[#3E2F1C]">{item.title}</p>
                <p className="text-[#8B6E4E]">${item.price}</p>
              </div>
              <button
                onClick={() => handleRemove(item.id)}
                className="bg-[#C79C6F] text-white px-4 py-2 rounded hover:bg-[#A67C50] transition"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="flex justify-between items-center p-4 border-t font-semibold text-[#3E2F1C]">
            <p>Total Items: {totalItems}</p>
            <p>Total Price: ${totalPrice}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;