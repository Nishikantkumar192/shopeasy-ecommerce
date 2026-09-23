import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";
import ShowProduct from "../components/ShowProduct";

const DisplaySpecificOrderDetails = () => {
  const [details, setDetails] = useState({});
  const [visibility, setVisibility] = useState(false);
  const { id } = useParams();
  useEffect(() => {
    userOrderDetails();
  }, []);
  const userOrderDetails = async () => {
    try {
      const { data } = await api.post(`/api/orders/specificOrderDetails/${id}`);
      setDetails(data.orderDetails);
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };
  const handleVisibility = () => {
    setVisibility(visibility ? false : true);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-pink-200 px-4 py-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-pink-200 p-6 sm:p-8">
        <div className="w-full text-center text-2xl sm:text-3xl font-bold text-gray-800 mb-8">
          Order_owner : {details?.relatedUser?.username}
        </div>

        <div className="flex flex-col items-center gap-4 text-gray-700">
          <span className="text-xl sm:text-2xl font-semibold">
            Amount:{" "}
            <span className="text-pink-600">&#8377;{details.amount}</span>
          </span>

          <span
            className="
            text-lg sm:text-xl
            cursor-pointer
            underline
            underline-offset-4
            decoration-pink-500
            hover:text-pink-600
            transition-colors
            duration-200
          "
            onClick={() => handleVisibility()}
          >
            Order_Status:{" "}
            <span className="font-semibold">{details.orderStatus}</span>
          </span>

          {visibility && (
            <select
              className="
              outline-none
              border
              border-pink-300
              rounded-lg
              px-4
              py-2
              text-lg
              bg-white
              shadow-sm
              focus:ring-2
              focus:ring-pink-400
              cursor-pointer
            "
              name="status"
            >
              <option value="">Change order status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
            </select>
          )}

          <span className="text-lg sm:text-xl">
            <span className="font-semibold">Payment_status :</span>{" "}
            {details.paymentStatus}
          </span>

          <span className="text-lg sm:text-xl text-center break-words">
            <span className="font-semibold">Address :</span>{" "}
            {details.relatedUser?.address}
          </span>

          <span className="text-lg sm:text-xl">
            <span className="font-semibold">Phone_number :</span>{" "}
            {details.relatedUser?.phone_no}
          </span>
        </div>

        <div
          className="
          flex
          flex-wrap
          justify-center
          items-stretch
          gap-6
          pt-10
          mt-8
          border-t
          border-gray-200
        "
        >
          {details?.products?.map((product) => {
            return <ShowProduct item={product.productId} key={product._id} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default DisplaySpecificOrderDetails;
