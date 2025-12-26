import { useState, useEffect } from "react";

export default function Cart() {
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
    <div className="p-6 max-w-4xl mx-auto bg-[#EFE6D8] rounded-2xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-[#5C4033]">Your Cart</h1>
      {totalItems === 0 ? (
        <p className="text-[#5C4033]">Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center mb-4 p-4 border rounded-lg bg-[#D8C9B6]"
            >
              <div>
                <p className="font-semibold text-[#5C4033]">{item.title}</p>
                <p className="text-[#2F1F1F]">${item.price}</p>
              </div>
              <button
                onClick={() => handleRemove(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
          <div className="flex justify-between items-center p-4 border-t font-semibold text-[#5C4033]">
            <p>Total Items: {totalItems}</p>
            <p>Total Price: ${totalPrice}</p>
          </div>
        </>
      )}
    </div>
  );
}