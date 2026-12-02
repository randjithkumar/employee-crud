
import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import { Provider } from "react-redux";

import { BrowserRouter } from "react-router-dom";

import { store } from "./store/store";

import {
  ThemeProvider
} from "./context/ThemeContext";

import {
  AuthProvider
} from "./auth/AuthContext";

import AuthStateBridge
  from "./auth/AuthStateBridge";

import {
  initializeKeycloak
} from "./auth/keycloak";

import App from "./App";

import "./index.css";

import ErrorBoundary from "./components/ErrorBoundary";

const root = createRoot(
  document.getElementById("root")!
);

async function bootstrap() {

  root.render(
    <p>Initializing application...</p>
  );

  try {

    await initializeKeycloak();

    root.render(

      <StrictMode>

        <Provider store={store}>

          <AuthProvider>

            <AuthStateBridge />

            <ThemeProvider>

              <BrowserRouter>

                <ErrorBoundary>
                  <App />
                </ErrorBoundary>

              </BrowserRouter>

            </ThemeProvider>

          </AuthProvider>

        </Provider>

      </StrictMode>
    );

  } catch {

    root.render(

      <main>

        <h1>Authentication unavailable</h1>

        <p>
          Unable to connect to the
          identity provider.
        </p>

        <button
          onClick={() =>
            window.location.reload()
          }
        >
          Retry
        </button>

      </main>
    );
  }
}

void bootstrap();
