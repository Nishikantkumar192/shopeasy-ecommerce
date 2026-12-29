import { useEffect, useState } from "react";
import ShowProduct from "../components/ShowProduct";
import Payment from "./Payment";
import PriceDetails from "./PriceDetails";
import { useContext } from "react";
import NoteContext from "../context/NoteContext";
const CartItems = () => {
  const context=useContext(NoteContext);
  const {cartItems,cartHistory}=context;
  useEffect(() => {
    cartItems();
  }, []);
  if (cartHistory.length===0) {
    return (
      <div className="flex flex-col justify-center items-center h-[calc(100vh-56px)]">
        <h2 className="text-5xl">😕 Empty Cart</h2>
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
