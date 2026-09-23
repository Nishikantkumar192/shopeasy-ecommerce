import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../api/axios";
import ShowOrder from "./ShowOrder";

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
  if (order.length === 0) {
    return (
      <div className="h-[calc(100vh-56px)] bg-yellow-500 flex items-center justify-center">
        <p className="text-white text-3xl sm:text-5xl font-semibold">
          No Order Placed
        </p>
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
    h-[calc(100vh-56px)]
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
