import React from "react";
import api from "../api/axios";
import { toast } from "react-toastify";
import NoteContext from "../context/NoteContext";

import { useContext } from "react";
import { useNavigate } from "react-router-dom";
const Payment = (props) => {
  const context = useContext(NoteContext);
  const { isLoggedIn } = context;
  const navigate=useNavigate();
  const handlePayment = async () => {
    if (
      isLoggedIn &&
      isLoggedIn.role === "user" &&
      (!isLoggedIn.address || !isLoggedIn.phone_no)
    ) {
      toast.warning("Please update your address and phone number first.");
      navigate("/update-profile");
      return;
    }
    if(isLoggedIn && isLoggedIn.role === "guest"){
      toast.warning("Please login to continue with payment.");
      navigate("/log-in");
      return;
    } 
    try {
      const { data } = await api.post("/api/order/create-order", {
        amount: props.totalAmount,
        products: props.products,
      });
      const options = {
        key: "rzp_test_Sd5LIu1YzylBAa",
        amount: data.order.amount,
        currency: "INR",
        name: "shopeasy",
        description: "Order Payment",
        order_id: data.order.orderId,
        handler: async function (response) {
          try {
            const verify = await api.post("/api/order/verifyPayment", {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            if (verify.data.success) {
              alert("payment successful!");
            }
          } catch (err) {
            console.log("error", err.response?.data);
            console.log(err);
          }
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };
  return (
    <div className="w-full bg-orange-500 shadow-lg px-6 py-4 flex justify-between items-center rounded-xl font-medium">
      <div className="flex flex-col gap-1">
        <span className="line-through text-gray-700 text-lg">
          &#8377;{props.totalOldPrice}
        </span>

        <span className="text-2xl font-bold text-white">
          &#8377;{props.totalAmount}
        </span>
      </div>

      {
        <div
          onClick={() => {
            handlePayment();
          }}
          className="
        px-6
        py-2
        bg-white
        text-orange-600
        font-semibold
        rounded-lg
        shadow-md
        cursor-pointer
        transition-all
        duration-200
        hover:bg-orange-50
        hover:-translate-y-1
        hover:shadow-lg
        active:translate-y-0
        active:scale-95
      "
        >
          Continue
        </div>
      }
    </div>
  );
};

export default Payment;
