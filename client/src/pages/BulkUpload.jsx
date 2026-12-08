
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";

const BulkUpload = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);

  const allowedTypes = [
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-excel",
    "text/csv",
    "application/csv",
  ];

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    const extension = selectedFile.name.split(".").pop().toLowerCase();

    if (!["xlsx", "xls", "csv"].includes(extension)) {
      toast.error("Please select an Excel or CSV file.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      toast.error("File size should not exceed 5 MB.");
      return;
    }

    setFile(selectedFile);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      toast.error("Please select an Excel file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const { data } = await api.post(
        "/api/product/bulk-upload",
        formData
      );

      toast.success(data.message || "Products uploaded successfully!");
      setFile(null);

    } catch (err) {
      toast.error(
        err.response?.data?.message || "Unable to upload products."
      );
    } finally {
      setLoading(false);
    }
  };

  const removeFile = () => {
    setFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const formatSize = (size) => {
    return (size / (1024 * 1024)).toFixed(2) + " MB";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100 px-4 py-12">

      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-green-100 text-green-600 flex items-center justify-center text-3xl mb-5">
            <i className="fa-solid fa-file-excel"></i>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
            Bulk Product Upload
          </h1>

          <p className="text-gray-500 mt-3">
            Upload an Excel sheet and add multiple products
            to your ShopEasy store at once.
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-orange-100/60 border border-gray-100 p-6 sm:p-9">

          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-800">
              Upload Excel File
            </h2>

            <span className="text-xs font-semibold bg-green-50 text-green-600 px-3 py-1.5 rounded-full">
              XLSX / XLS / CSV
            </span>
          </div>

          {/* Drag and Drop */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
            className={`border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 ${
              dragActive
                ? "border-orange-500 bg-orange-50"
                : "border-gray-300 hover:border-orange-400 hover:bg-orange-50/50"
            }`}
          >
            <div className="w-16 h-16 mx-auto rounded-full bg-orange-100 text-orange-500 flex items-center justify-center text-2xl mb-5">
              <i className="fa-solid fa-cloud-arrow-up"></i>
            </div>

            <h3 className="text-lg font-semibold text-gray-800">
              Drag and drop your Excel file here
            </h3>

            <p className="text-gray-400 text-sm my-3">
              or click below to browse your files
            </p>

            <span className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-semibold transition">
              Browse Files
            </span>

            <p className="text-xs text-gray-400 mt-5">
              Maximum file size: 5 MB
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            hidden
            onChange={(e) => handleFile(e.target.files[0])}
          />

          {/* Selected File */}
          {file && (
            <div className="mt-6 border border-green-200 bg-green-50 rounded-xl p-4 flex items-center gap-4">

              <div className="w-12 h-12 bg-white rounded-xl text-green-600 flex items-center justify-center text-2xl">
                <i className="fa-solid fa-file-excel"></i>
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">
                  {file.name}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {formatSize(file.size)}
                </p>
              </div>

              <button
                type="button"
                onClick={removeFile}
                className="text-red-500 hover:bg-red-100 rounded-lg w-9 h-9"
                aria-label="Remove file"
              >
                <i className="fa-solid fa-trash"></i>
              </button>
            </div>
          )}

          {/* Upload Button */}
          <button
            type="button"
            onClick={handleUpload}
            disabled={!file || loading}
            className="w-full mt-7 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-orange-100 transition flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <i className="fa-solid fa-spinner fa-spin"></i>
                Uploading...
              </>
            ) : (
              <>
                <i className="fa-solid fa-upload"></i>
                Upload Products
              </>
            )}
          </button>

        </div>

        {/* Information */}
        <div className="mt-7 bg-orange-50 border border-orange-100 rounded-2xl p-5 flex gap-3">
          <i className="fa-solid fa-circle-info text-orange-500 text-lg mt-1"></i>

          <div>
            <h3 className="font-semibold text-gray-800">
              Before uploading
            </h3>

            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
              Make sure your Excel sheet follows the ShopEasy
              product template and contains all required product
              information. Images are handled separately.
            </p>
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center mt-7">
          <button
            onClick={() => navigate("/add-products")}
            className="text-gray-500 hover:text-orange-600 font-medium transition"
          >
            <i className="fa-solid fa-arrow-left mr-2"></i>
            Back to Add Products
          </button>
        </div>

      </div>
    </div>
  );
};

export default BulkUpload;
