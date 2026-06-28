import { Routes, Route, Navigate} from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";


function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <div className="w-full max-w-lg bg-white/5 backdrop-blur-xl rounded-2xl p-8">
        {children}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
       <Route path="/" element={<Navigate to="/login" replace />} />

      <Route
        path="/login"
        element={
          <AuthLayout>
            <Login />
          </AuthLayout>
        }
      />

      <Route
        path="/register"
        element={
          <AuthLayout>
            <Register/>
          </AuthLayout>
        }
      />

    <Route
        path="/forgot-password"
        element={
          <AuthLayout>
            <ForgotPassword/>
          </AuthLayout>
        }
      />

    </Routes>
  );
}