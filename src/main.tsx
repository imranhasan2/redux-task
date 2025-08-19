import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import route from "./routes/route.tsx";
import store from "./store/store.ts";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <div className="mx-auto max-w-7xl px-4">
        <RouterProvider router={route} />
      </div>
    </Provider>
  </StrictMode>
);
