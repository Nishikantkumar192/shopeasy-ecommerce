import React from "react";
import { Link } from "react-router-dom";

const ShowOrder = ({ obj }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };
  return (
    <Link
      to={`/order-related-to-user/${obj._id}`}
      className="w-[280px] sm:w-[300px] lg:w-[320px]"
    >
      <div
        className="
      bg-white
      border border-red-500
      rounded-xl
      p-4
      shadow-[0_0_8px_rgba(255,255,255,0.25)]
      transition-all
      duration-300
      ease-out
      hover:-translate-y-2
      hover:scale-[1.02]
      hover:shadow-[0_8px_20px_rgba(255,0,0,0.3)]
      hover:bg-red-50
      overflow-hidden
      break-words
    "
      >
        <span>Owner:{obj.relatedUser.username}</span>
        <span>amount: &#8377;{obj.amount}</span>
        <span>Payment: {obj.paymentStatus}</span>
        <span>Order_date:{formatDate(obj.createdAt)}</span>
      </div>
    </Link>
  );
};

export default ShowOrder;
