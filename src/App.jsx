import Create from "./components/Create";
import Read from "./components/Read";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
 

  return (
    <div className="flex w-full min-h-screen bg-gray-500 p-10 gap-10">
      <Create  />
      <Read />

      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="dark"
        toastStyle={{ zIndex: 9999 }}
      />
    </div>
  );
};

export default App;

