import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../api/axios";
import ShowOrder from "./ShowOrder";
import {ShoppingBag} from "lucide-react";

const Orders = () => {
  const [order, setOrders] = useState([]);
  useEffect(() => {
    fetchOrders();
  }, []);
  const fetchOrders = async () => {
    try {
      const { data } = await api.get("/api/orders/fetchOrders");
      setOrders(data.orders);
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };
if (Array.isArray(order) && order.length === 0) {
  return (
    <div className="min-h-[calc(100vh-56px)] flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 via-white to-orange-50 px-4">

      {/* Icon */}
      <div className="w-24 h-24 flex items-center justify-center bg-orange-100 rounded-full mb-6">
        <ShoppingBag className="w-12 h-12 text-orange-500" />
      </div>

      {/* Heading */}
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 text-center">
        No Orders Placed Yet!
      </h1>

      {/* Description */}
      <p className="text-gray-500 text-center max-w-md mt-4 leading-relaxed">
        You haven't placed any orders yet. Your next favourite purchase
        could be just a click away. Explore our collection and start shopping!
      </p>

      {/* Button */}
      <button
        onClick={() => navigate("/")}
        className="mt-8 px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl shadow-lg shadow-orange-200 transition-all duration-300 hover:-translate-y-1"
      >
        Explore Products
      </button>
    </div>
  );
}
  return (
    <div
      className="
    flex
    flex-wrap
    justify-center
    items-start
    gap-6
    min-h-screen
    bg-black
    border-t
    p-6
  "
    >
      {order.map((obj) => {
        return <ShowOrder obj={obj} key={obj._id} />;
      })}
    </div>
  );
};

export default Orders;
