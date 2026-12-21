import "./react-global";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { ErrorBoundary } from "react-error-boundary";
import { BrandProvider } from "./context/BrandContext.tsx";
import "./index.css";

const rootElement = document.createElement("div");
rootElement.id = "root";

document.body.appendChild(rootElement);
document.body.style.overflow = "hidden";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary fallback={<div>Something went wrong</div>}>
      <BrandProvider>
        <App />
      </BrandProvider>
    </ErrorBoundary>
  </StrictMode>
);
