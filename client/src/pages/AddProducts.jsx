import React from "react";
import { useNavigate } from "react-router-dom";

const AddProducts = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 px-5 py-14 flex items-center justify-center">

      <div className="w-full max-w-5xl">

        {/* Heading */}
        <div className="text-center mb-12">
          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            PRODUCT MANAGEMENT
          </span>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
            Add Products
          </h1>

          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Choose how you want to add products to your ShopEasy store.
            Add products individually or upload multiple products at once.
          </p>
        </div>

        {/* Two Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Single Product */}
          <div
            onClick={() => navigate("/addItem")}
            className="group cursor-pointer bg-white border border-gray-100 rounded-3xl p-8 sm:p-10 shadow-lg shadow-orange-100/50 hover:shadow-2xl hover:shadow-orange-200/60 hover:-translate-y-2 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center text-3xl mb-7 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
              <i className="fa-solid fa-box-open"></i>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Add Single Product
            </h2>

            <p className="text-gray-500 leading-relaxed mb-8">
              Add one product at a time by entering its name, description,
              price, category, images and other details.
            </p>

            <div className="flex items-center justify-between border-t border-gray-100 pt-5">
              <span className="text-orange-600 font-semibold">
                Add a product
              </span>

              <span className="w-10 h-10 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all">
                <i className="fa-solid fa-arrow-right"></i>
              </span>
            </div>
          </div>

          {/* Excel Upload */}
          <div
            onClick={() => navigate("/add-items-in-bulk")}
            className="group cursor-pointer bg-white border border-gray-100 rounded-3xl p-8 sm:p-10 shadow-lg shadow-orange-100/50 hover:shadow-2xl hover:shadow-orange-200/60 hover:-translate-y-2 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center text-3xl mb-7 group-hover:bg-green-500 group-hover:text-white transition-all duration-300">
              <i className="fa-solid fa-file-excel"></i>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              Bulk Upload (Excel)
            </h2>

            <p className="text-gray-500 leading-relaxed mb-8">
              Upload multiple products together using an Excel sheet.
              Save time by adding your product details in one file.
            </p>

            <div className="flex items-center justify-between border-t border-gray-100 pt-5">
              <span className="text-green-600 font-semibold">
                Upload Excel sheet
              </span>

              <span className="w-10 h-10 rounded-full bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-all">
                <i className="fa-solid fa-arrow-right"></i>
              </span>
            </div>
          </div>

        </div>

        <p className="text-center text-sm text-gray-400 mt-10">
          Choose an option above to continue managing your products.
        </p>

      </div>
    </div>
  );
};

export default AddProducts;
