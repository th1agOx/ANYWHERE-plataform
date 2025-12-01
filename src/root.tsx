import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import GlobalStyle from "./styles/globalStyle";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectRoute";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import ProductsPage from "./pages/ProductsPage";
import MyEnrollmentsPage from "./pages/MyEnrollments";
import ProfilePage from "./pages/ProfilePage";

// Checkout from cackto.pay

const theme = {
  colors: {
    primary: '#2563EB',
    secondary: '#1D4ED8',
    success: '#16A34A',
    text: '#111827',
    background: '#F9FAFB',
  },
  spacing: (value: number) => `${value * 0.5}rem `,
};


export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Rotas públicas */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Rotas protegidas */}
            <Route element={<ProtectedRoute />} >
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/my-enrollments" element={<MyEnrollmentsPage />} />
              <Route path='/profile' element={< ProfilePage/>} />
              {/* <Route path="/checkout" element={<CheckoutPage />} /> */}
              <Route path="checkout/success" element={<h2>Checkout Successful!</h2>} />
            </Route>

            {/* Rota curinga para redirecionar para a home (FALLBACK 404)*/}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
      </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}