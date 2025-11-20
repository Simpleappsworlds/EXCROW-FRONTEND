import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import EscrowList from "./pages/EscrowList";
import NewEscrow from "./pages/NewEscrow";
import Confirm from "./pages/Confirm";
import Wallet from "./pages/Wallet";
import Profile from "./pages/Profile";
import Services from "./pages/Services";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/auth" element={<Auth />} />

        {/* Protected Routes with Layout */}
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />
        <Route
          path="/escrow"
          element={
            <Layout>
              <EscrowList />
            </Layout>
          }
        />
        <Route
          path="/new-escrow"
          element={
            <Layout>
              <NewEscrow />
            </Layout>
          }
        />
        <Route
          path="/confirm"
          element={
            <Layout>
              <Confirm />
            </Layout>
          }
        />
        <Route
          path="/wallet"
          element={
            <Layout>
              <Wallet />
            </Layout>
          }
        />
        <Route
          path="/profile"
          element={
            <Layout>
              <Profile />
            </Layout>
          }
        />
        <Route
          path="/services"
          element={
            <Layout>
              <Services />
            </Layout>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
