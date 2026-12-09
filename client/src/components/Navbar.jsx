import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import NoteContext from "../context/NoteContext";

const Navbar = () => {
  const context = useContext(NoteContext);
  const [user, setUser] = useState(false);
  const { LogoutUser, isLoggedIn, removeProduct, addDelete } = context;
  const handleDropdown = () => {
    if (user) setUser(false);
    else setUser(true);
  };
  return (
    <div className="bg-gray-950/95 backdrop-blur-md text-gray-300 sticky top-0 w-full min-h-[56px] px-4 sm:px-6 flex justify-between items-center z-50 border-b border-gray-800 shadow-lg">
      <div className="flex items-center gap-1 sm:gap-2">
        {isLoggedIn &&
          isLoggedIn?.role === "admin" &&
          addDelete.length !== 0 && (
            <button
              className="
              px-3 py-2
              text-red-400
              hover:text-red-300
              hover:bg-red-500/10
              rounded-lg
              transition-all duration-200
            "
              onClick={() => removeProduct()}
            >
              Delete
            </button>
          )}

        <Link
          className="
          px-3 py-2
          text-sm sm:text-base
          font-medium
          rounded-lg
          hover:text-white
          hover:bg-white/10
          transition-all duration-200
        "
          to="/"
        >
          Home
        </Link>

        {isLoggedIn && isLoggedIn?.role === "admin" && (
          <Link
            className="
            px-3 py-2
            text-sm sm:text-base
            font-medium
            rounded-lg
            hover:text-white
            hover:bg-white/10
            transition-all duration-200
          "
            to="/add-products"
          >
            AddItem
          </Link>
        )}

        {isLoggedIn && isLoggedIn?.role === "admin" ? (
          <Link
            className="
            px-3 py-2
            text-sm sm:text-base
            font-medium
            rounded-lg
            hover:text-white
            hover:bg-white/10
            transition-all duration-200
          "
            to={"/orders"}
          >
            Orders
          </Link>
        ) : (
          <Link
            className="
            px-3 py-2
            text-sm sm:text-base
            font-medium
            rounded-lg
            hover:text-white
            hover:bg-white/10
            transition-all duration-200
          "
            to={"/cart-items"}
          >
            Cart_Items
          </Link>
        )}

        {isLoggedIn && isLoggedIn.role === "user" && (
          <Link
            to={"/my-orders"}
            className="
            px-3 py-2
            text-sm sm:text-base
            font-medium
            rounded-lg
            hover:text-white
            hover:bg-white/10
            transition-all duration-200
          "
          >
            My-orders
          </Link>
        )}
      </div>

      <div className="relative">
        {!isLoggedIn || isLoggedIn.username === "Guest" ? (
          <Link
            className="
            px-4 py-2
            text-sm sm:text-base
            font-medium
            text-white
            bg-green-600
            hover:bg-green-500
            rounded-lg
            transition-all duration-200
            shadow-md
          "
            to="/log-in"
          >
            Log-in
          </Link>
        ) : (
          <div
            className="
            rounded-full
            flex
            justify-center
            items-center
            cursor-pointer
            h-10
            w-10
            bg-gradient-to-br
            from-indigo-500
            to-purple-600
            text-white
            font-semibold
            text-lg
            mr-2
            border-2
            border-white/20
            shadow-md
            hover:scale-110
            hover:border-white/50
            transition-all duration-200
          "
            onClick={() => handleDropdown()}
          >
            {isLoggedIn.username[0].toUpperCase()}
          </div>
        )}

        {user && (
          <div
            className="
            absolute
            top-14
            right-0
            min-w-[240px]
            bg-white
            p-4
            rounded-xl
            shadow-2xl
            border
            border-gray-200
            z-50
          "
          >
            <p className="text-lg font-semibold text-gray-900 pb-2">
              {isLoggedIn?.username}
            </p>

            {isLoggedIn?.username != "Guest" && (
              <p className="text-sm text-gray-500 pb-3 border-b border-gray-200">
                {isLoggedIn?.email}
              </p>
            )}

            {isLoggedIn?.role!=="admin" ?<Link
              to={"/my-orders"}
              className="
              block
              mt-3
              px-3 py-2
              text-gray-700
              rounded-lg
              hover:bg-gray-100
              hover:text-black
              transition-colors duration-200
            "
            >
              My Orders
            </Link>:<Link
            to={"/orders"}
              className="
              block
              mt-3
              px-3 py-2
              text-gray-700
              rounded-lg
              hover:bg-gray-100
              hover:text-black
              transition-colors duration-200
            ">Orders
            </Link>}

            {isLoggedIn?.role==="user" && (
              <Link to={"/add-update-user-details"} 
              className="
              block
              mt-3
              px-3 py-2
              text-gray-700
              rounded-lg
              hover:bg-gray-100
              hover:text-black
              transition-colors duration-200
            ">update-details</Link>
            )}
            {isLoggedIn?.username !== "Guest" && (
              <span
                className="
                block
                mt-1
                px-3 py-2
                text-red-600
                cursor-pointer
                rounded-lg
                hover:bg-red-50
                hover:text-red-700
                transition-colors duration-200
              "
                onClick={() => {
                  LogoutUser();
                  handleDropdown();
                }}
              >
                Logout
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default Navbar;
