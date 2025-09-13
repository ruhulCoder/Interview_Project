import "antd/dist/reset.css";
import { store } from "./store/store";
import { Provider } from "react-redux";
import { NotFound } from "./pages/NotFound";
import { BillingPage } from "./pages/BillingPage";
import { ProductsPage } from "./pages/ProductPage";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

function App() {
  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/products" />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/billing" element={<BillingPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
