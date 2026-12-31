import { useEffect, useState } from "react";
import ShowProduct from "../components/ShowProduct";
import Payment from "./Payment";
import PriceDetails from "./PriceDetails";
import { useContext } from "react";
import NoteContext from "../context/NoteContext";
import {useNavigate} from "react-router-dom";
import { ShoppingBag } from "lucide-react";
const CartItems = () => {
  const navigate=useNavigate();
  const context=useContext(NoteContext);
  const {cartItems,cartHistory}=context;
  useEffect(() => {
    cartItems();
  }, []);
if (Array.isArray(cartHistory) && cartHistory.length === 0) {
  return (
    <div className="min-h-[calc(100vh-56px)] flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4">
      <div className="w-24 h-24 flex items-center justify-center bg-blue-100 rounded-full mb-6">
        <ShoppingBag className="w-12 h-12 text-blue-600" />
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center">
        No Cart History Yet!
      </h2>

      <p className="mt-3 text-gray-500 text-center max-w-md leading-relaxed">
        Looks like you haven't added any items to your cart yet.
        Start exploring our collection and find something you love!
      </p>

      <button
        onClick={() => navigate("/")}
        className="mt-8 px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1"
      >
        Start Shopping
      </button>
    </div>
  );
}
  const products=(Array.isArray(cartHistory) && cartHistory.map((item)=>({
    productId:item.relatedProduct?._id,
    quantity:item.quantity,
  })));
  const totalOldPrice =(Array.isArray(cartHistory) && cartHistory.reduce(
    (total, item) => total + (item.relatedProduct?.oldPrice || 0) * item.quantity,
    0,
  ));
  const totalAmount = (Array.isArray(cartHistory) && cartHistory.reduce(
    (total, item) => total + (item.relatedProduct?.price || 0) * item.quantity,
    0,
  ));
  return (
    <div>
      <div className="flex flex-wrap justify-center items-center gap-4 bg-gray-450 min-h-screen">
        {Array.isArray(products) && cartHistory.map((product) => {
          return (
            <ShowProduct
              item={product.relatedProduct}
              quantity={product.quantity}
              updatedAt={product.updatedAt}
              key={product._id}
            />
          );
        })}
      {totalAmount && <PriceDetails totalAmount={totalAmount} platFormCharge={11} delivaryCharge={50} totalOldPrice={totalOldPrice}/>}
      </div>
      {totalAmount != 0 && (
        <Payment totalAmount={totalAmount+11+50} totalOldPrice={totalOldPrice} products={products}/>
      )}
    </div>
  );
};

export default CartItems;
