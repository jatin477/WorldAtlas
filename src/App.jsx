import "./App.css";
import Layout from "./Components/Layouts/Layout";
import Country from "./pages/Country";
import Home from "./pages/Home";
import About from "./pages/About";

const App = () => {
  return (
    <>
      <Layout />
      <Home />
      <About />
      <Country />
    </>
  );
};

export default App;
