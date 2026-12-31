import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../api/axios";
import DisplayMyOrders from "./DisplayMyOrders";
import {ShoppingBag} from "lucide-react";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const fetchingOrders = async () => {
    try {
      const { data } = await api.get("/api/orders/fetching-my-orders");
      setOrders(data.myOrders);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };
  useEffect(() => {
    fetchingOrders();
  }, []);
  const removeHistory=async(id)=>{
    try{
      const {data}=await api.get(`/api/orders/remove-order-history-for-user/${id}`);
      toast.success(data.success);
      fetchingOrders();
    }catch(err){
      toast.error(err.response?.data?.message || err.message);
    }
  }
if (Array.isArray(orders) && orders.length === 0) {
  return (
    <div className="min-h-[calc(100vh-56px)] flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4">

      {/* Icon */}
      <div className="w-24 h-24 flex items-center justify-center bg-blue-100 rounded-full mb-6">
        <ShoppingBag className="w-12 h-12 text-blue-600" />
      </div>

      {/* Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
        No Orders Yet!
      </h1>

      {/* Description */}
      <p className="text-gray-500 text-center max-w-md mt-4 leading-relaxed">
        You haven't placed any orders yet. Discover our amazing collection,
        find your favourite products, and make your first purchase today!
      </p>

      {/* Button */}
      <button
        onClick={() => navigate("/")}
        className="mt-8 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-1"
      >
        Start Shopping
      </button>
    </div>
  );
}
return (
  <div className="min-h-screen bg-gray-100 flex flex-col items-center gap-6 px-4 py-6">
    {orders.map((order) => {
      return (
        <div
          className="w-full max-w-5xl bg-white rounded-2xl shadow-md border border-gray-200 p-5 
                     flex flex-wrap items-center justify-between gap-6
                     hover:shadow-lg transition-shadow duration-200"
        >
          {/* Products */}
          <div className="flex flex-wrap gap-4 flex-1">
            {order.products.map((product) => {
              return (
                <DisplayMyOrders
                  obj={product}
                  key={order?._id}
                />
              );
            })}
          </div>

          {/* Remove */}
          <div>
            <span
              className="inline-block px-4 py-2 rounded-lg bg-red-50 text-red-600 
                         font-semibold cursor-pointer hover:bg-red-600 hover:text-white 
                         transition-all duration-200"
              onClick={() => removeHistory(order?._id)}
            >
              Remove
            </span>
          </div>
        </div>
      );
    })}
  </div>
);
};

export default MyOrders;
