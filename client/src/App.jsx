import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductItem from "./components/ProductForm";
import { ToastContainer } from "react-toastify";
import NoteState from "./context/NoteState";
import AuthForm from "./components/AuthForm";
import UpdateProductDetails from "./pages/UpdateProductDetails";
import ParticularProductDetails from "./pages/ParticularProductDetails";
import CartItems from "./pages/CartItems";
import FilterProducts from "./pages/FilterProducts";
import ForgetForm from "./pages/ForgetForm";
import Orders from "./pages/Orders";
import DisplaySpecificOrderDetails from "./pages/DisplaySpecificOrderDetails";
import MyOrders from "./pages/MyOrders";
import AddProducts from "./pages/AddProducts";
import BulkUpload from "./pages/BulkUpload";
import ProfileUpdate from "./pages/ProfileUpdate";

function App() {
  return (
    <Router>
      <NoteState>
        <Navbar />
        <ToastContainer />
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="/add-products" element={<AddProducts/>}/>  
          <Route
            exact
            path="/addItem"
            element={
              <ProductItem
                heading="Add new product"
                type="add"
                work="Add product"
              />
            }
          />
          <Route exact path="/add-items-in-bulk" element={<BulkUpload/>}/>
          <Route
            exact
            path="/UpdateProductDetails/:id"
            element={<UpdateProductDetails />}
          />
          <Route exact path="/log-in" element={<AuthForm />} />
          <Route exact path="/sign-up" element={<AuthForm />} />
          <Route exact path="/forget-password" element={<ForgetForm />} />
          <Route
            exact
            path="/specificItem/:id"
            element={<ParticularProductDetails />}
          />
          <Route
            exact
            path="/updateItemInformation/:id"
            element={<UpdateProductDetails />}
          />
          <Route exact path="/cart-items" element={<CartItems />} />
          <Route exact path="/orders" element={<Orders/>}/>
          <Route exact path="/filter-products" element={<FilterProducts />} />
          <Route exact path="/order-related-to-user/:id" element={<DisplaySpecificOrderDetails/>}/>
          <Route exact path="/my-orders" element={<MyOrders/>}/>
          <Route exact path="/update-profile" element={<ProfileUpdate/>}/>
        </Routes>
      </NoteState>
    </Router>
  );
}

export default App;
