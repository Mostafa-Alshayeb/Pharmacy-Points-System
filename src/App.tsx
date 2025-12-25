import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { SettingsProvider } from "./context/SettingsContext";
import LoginPage from "./pages/Login";
import AppLayout from "./layout/AppLayout";
import ScanPage from "./pages/Scan";
import DashboardPage from "./pages/Dashboard";
import CustomersPage from "./pages/Customers";
import TransactionsPage from "./pages/Transactions";
import SettingsPage from "./pages/Settings";
import { Toaster } from "./components/ui/toaster";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <ThemeProvider>
      <SettingsProvider>
        <Router>
          <div className="min-h-screen bg-background">
            <Routes>
              <Route
                path="/login"
                element={
                  isAuthenticated ? (
                    <Navigate to="/dashboard" replace />
                  ) : (
                    <LoginPage onLogin={handleLogin} />
                  )
                }
              />
              <Route
                path="/*"
                element={
                  isAuthenticated ? (
                    <AppLayout onLogout={handleLogout}>
                      <Routes>
                        <Route path="/dashboard" element={<DashboardPage />} />
                        <Route path="/customers" element={<CustomersPage />} />
                        <Route
                          path="/transactions"
                          element={<TransactionsPage />}
                        />
                        <Route path="/scan" element={<ScanPage />} />
                        <Route path="/settings" element={<SettingsPage />} />
                        <Route
                          path="*"
                          element={<Navigate to="/dashboard" replace />}
                        />
                      </Routes>
                    </AppLayout>
                  ) : (
                    <Navigate to="/login" replace />
                  )
                }
              />
            </Routes>
            <Toaster />
          </div>
        </Router>
      </SettingsProvider>
    </ThemeProvider>
  );
}

export default App;
