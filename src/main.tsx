import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { ToggleThemeProvider } from "./contexts/ToggleThemeContext/ToggleThemeProvider.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CoffeeProvider } from "./contexts/CartContext/CoffeeProvider.tsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <CoffeeProvider>
        <ToggleThemeProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </ToggleThemeProvider>
      </CoffeeProvider>
    </QueryClientProvider>
  </StrictMode>,
);
