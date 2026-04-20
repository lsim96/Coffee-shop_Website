import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./layout/Header/Header";
import Footer from "./layout/Footer/Footer";
import HomePage from "./pages/HomePage/HomePage";
import CartPage from "./pages/CartPage/CartPage";
import CoffeeDetailsPage from "./pages/CoffeeDetailsPage/CoffeeDetailsPage";
import CreateCoffeePage from "./pages/CreateCoffeePage/CreateCoffeePage";
import BlogPage from "./pages/BlogPage/BlogPage";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Navigate to="/coffees" />} />
          <Route path="/coffees" element={<HomePage />} />
          <Route path="/coffees/:id" element={<CoffeeDetailsPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/coffees/add" element={<CreateCoffeePage />}></Route>
          <Route path="/coffees/blog" element={<BlogPage />}></Route>
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
