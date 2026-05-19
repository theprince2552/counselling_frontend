import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { Spinner } from "./components/Spinner";
import { AdminLayout } from "./components/admin/AdminLayout";
import { AdminProtectedRoute } from "./components/admin/AdminProtectedRoute";
import { useAppContext } from "./context/useAppContext";
import { AdminCollegesPage } from "./pages/admin/AdminCollegesPage";
import { AdminCounsellingPage } from "./pages/admin/AdminCounsellingPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { AdminLoginPage } from "./pages/admin/AdminLoginPage";
import { AdminMessagesPage } from "./pages/admin/AdminMessagesPage";
import { AdminPaymentsPage } from "./pages/admin/AdminPaymentsPage";
import { AdminStudentsPage } from "./pages/admin/AdminStudentsPage";
import { CounsellingPage } from "./pages/CounsellingPage";
import { DashboardPage } from "./pages/DashboardPage";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ProtectedRoute } from "./pages/ProtectedRoute";

function App() {
  const { isLoading } = useAppContext();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  if (isLoading) {
    return <Spinner label="Preparing counselling platform" />;
  }

  return (
    <div className="min-h-screen">
      {!isAdminRoute ? <Navbar /> : null}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/counselling"
            element={
              <ProtectedRoute>
                <CounsellingPage />
              </ProtectedRoute>
            }
          />
          <Route path="/admin/login" element={<AdminLoginPage />} />

          <Route element={<AdminProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route
                index
                element={<Navigate to="/admin/dashboard" replace />}
              />
              <Route path="dashboard" element={<AdminDashboardPage />} />
              <Route path="students" element={<AdminStudentsPage />} />
              <Route path="colleges" element={<AdminCollegesPage />} />
              <Route path="counselling" element={<AdminCounsellingPage />} />
              <Route path="payments" element={<AdminPaymentsPage />} />
              <Route path="messages" element={<AdminMessagesPage />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isAdminRoute ? <Footer /> : null}
    </div>
  );
}

export default App;
