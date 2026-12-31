import { useEffect,useContext } from "react"
import NoteContext from "../context/NoteContext"
import DisplayProduct from "./DisplayProduct";
import SearchBar from "../components/SearchBar";
const Home = () => {
  const context=useContext(NoteContext);
  const {getProducts,products,loading}=context;
  useEffect(()=>{
    getProducts();
  },[])

if (loading) {
  return (
    <div className="h-[calc(100vh-56px)] flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 px-4">
      {/* Loading Spinner */}
      <div className="relative flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
        <div className="absolute w-8 h-8 bg-blue-600 rounded-full opacity-10 animate-pulse"></div>
      </div>

      {/* Loading Message */}
      <h2 className="mt-8 text-2xl font-bold text-gray-800">
        Just a moment!
      </h2>

      <p className="mt-3 text-gray-500 text-center max-w-sm leading-relaxed">
        We're preparing everything for you. Please wait while we load your
        experience.
      </p>

      {/* Loading Indicator */}
      <div className="flex gap-2 mt-6">
        <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></span>
        <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]"></span>
        <span className="w-2 h-2 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]"></span>
      </div>
    </div>
  );
}

  return (
    <>
    <SearchBar/>
    <div className="flex flex-wrap justify-center gap-8 overflow-y-auto p-8 bg-gray-450 ">
      {Array.isArray(products) && products.map((item)=>{
        return <DisplayProduct item={item} key={item._id}/>
      })}
    </div>
    </>
  )
}

export default Home
