import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Auth0Provider } from '@auth0/auth0-react';
import App from './App.jsx';
import { UserProvider } from './context/UserContext.jsx';
import './index.css';
import './i18n'; // initialises i18n

// Auth0 placeholders
const domain = import.meta.env.VITE_AUTH0_DOMAIN || "placeholder.auth0.com";
const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID || "placeholder_client_id";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        redirect_uri: window.location.origin
      }}
    >
      <UserProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </UserProvider>
    </Auth0Provider>
  </StrictMode>,
);
