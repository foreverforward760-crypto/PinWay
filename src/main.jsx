import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from "./context/AuthContext";
import AppShell from "./AppShell";
import PinWaySimulation from "./demo/PinWaySimulation";
import "./index.css";

const root = createRoot(document.getElementById("root"));

if (window.location.pathname === "/demo") {
  // Keep the buyer demo independent of authentication, API calls, and backend data.
  root.render(
    <StrictMode>
      <PinWaySimulation />
    </StrictMode>
  );
} else {
  root.render(
    <StrictMode>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </StrictMode>
  );
}
