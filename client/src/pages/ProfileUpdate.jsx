
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";
import { useContext } from "react";
import NoteContext from "../context/NoteContext";

const ProfileUpdate = () => {
  const context=useContext(NoteContext);
  const {setIsLoggedIn}=context;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    phone_no: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.phone_no.trim() || !formData.address.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      const { data } = await api.put("/api/auth/update-profile", formData);
      setIsLoggedIn(data.user)
      toast.success(data.message || "Profile updated successfully!");
      navigate(-1);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Unable to update profile."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[calc(100vh-56px)] bg-gradient-to-br from-orange-50 via-white to-orange-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-orange-500 text-white text-3xl shadow-lg shadow-orange-200 mb-4">
            <i className="fa-solid fa-user-pen"></i>
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Complete Your Profile
          </h1>

          <p className="text-gray-500 mt-2">
            Please provide your contact details to continue with your order.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-orange-100/60 border border-orange-100 p-7 sm:p-9">

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label
                htmlFor="phone_no"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Phone Number <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <i className="fa-solid fa-phone"></i>
                </span>

                <input
                  type="tel"
                  id="phone_no"
                  name="phone_no"
                  value={formData.phone_no}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="address"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Delivery Address <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <span className="absolute left-4 top-4 text-gray-400">
                  <i className="fa-solid fa-location-dot"></i>
                </span>

                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your complete delivery address"
                  rows="4"
                  required
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-100 transition resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-orange-200 transition duration-200 flex items-center justify-center gap-2"
            >
              {loading ? "Updating..." : "Save Profile"}
              {!loading && <i className="fa-solid fa-arrow-right"></i>}
            </button>

          </form>

          <p className="text-center text-xs text-gray-400 mt-6">
            Your details will be used for order delivery.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileUpdate;
