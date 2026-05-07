import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { routesConfig } from "@app/router";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Provider } from "react-redux";
import { ClickerProvider } from "@app/providers/clickerContext";
import { store } from "@shared/store/store";
import "./shared/config/styles/index.scss";

const router = createBrowserRouter(routesConfig, { basename: "/" });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ClickerProvider>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </ClickerProvider>
  </StrictMode>,
);
