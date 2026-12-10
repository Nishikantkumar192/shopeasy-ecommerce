import React from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaRupeeSign,
  FaCalendarAlt,
  FaCreditCard,
  FaArrowRight,
  FaShoppingBag,
} from "react-icons/fa";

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

  const isPaid =
    obj.paymentStatus?.toLowerCase() === "paid" ||
    obj.paymentStatus?.toLowerCase() === "completed";

  return (
    <Link
      to={`/order-related-to-user/${obj._id}`}
      className="block w-full max-w-[340px] group"
    >
      <div
        className="
          relative overflow-hidden
          bg-white
          border border-gray-200
          rounded-2xl
          p-5
          shadow-sm
          transition-all duration-300
          hover:-translate-y-2
          hover:shadow-xl
          hover:border-red-300
        "
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
              <FaShoppingBag size={19} />
            </div>

            <div>
              <p className="text-xs text-gray-500 font-medium">
                ORDER ID
              </p>
              <h3 className="text-sm font-bold text-gray-800">
                #{obj._id.slice(-8).toUpperCase()}
              </h3>
            </div>
          </div>

          <span className="text-gray-400 group-hover:text-red-500 transition">
            <FaArrowRight />
          </span>
        </div>

        <div className="border-t border-gray-100 my-4"></div>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
            <FaUser size={14} />
          </div>

          <div className="min-w-0">
            <p className="text-xs text-gray-500">Customer</p>
            <p className="text-sm font-semibold text-gray-800 truncate">
              {obj.relatedUser?.username || "Guest User"}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-gray-500 mb-1">Total Amount</p>
            <p className="text-2xl font-bold text-gray-900 flex items-center">
              <FaRupeeSign size={17} />
              {Number(obj.amount).toLocaleString("en-IN")}
            </p>
          </div>

          <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
            <FaCreditCard size={17} />
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className="text-xs text-gray-500 font-medium">
            Payment Status
          </p>

          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              isPaid
                ? "bg-green-100 text-green-700"
                : "bg-orange-100 text-orange-700"
            }`}
          >
            {obj.paymentStatus}
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-500 pt-3 border-t border-gray-100">
          <FaCalendarAlt size={13} />
          <span className="text-xs">
            {formatDate(obj.createdAt)}
          </span>
        </div>

        <div className="absolute bottom-0 left-0 w-0 h-1 bg-red-500 group-hover:w-full transition-all duration-500"></div>
      </div>
    </Link>
  );
};

export default ShowOrder;
