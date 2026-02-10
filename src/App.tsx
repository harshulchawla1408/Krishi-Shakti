import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Layout from "@/components/layout/Layout";
import AdminLayout from "@/components/admin/AdminLayout";
import Index from "./pages/Index";
import About from "./pages/About";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import FarmerGuide from "./pages/FarmerGuide";
import GovernmentSchemes from "./pages/GovernmentSchemes";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Dashboard from "./pages/Dashboard";
import EmployeeProfile from "./pages/EmployeeProfile";
import EmployeeAttendance from "./pages/EmployeeAttendance";
import EmployeeLeaves from "./pages/EmployeeLeaves";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminEmployeeDashboard from "./pages/admin/AdminEmployeeDashboard";
import AdminEmployeeList from "./pages/admin/AdminEmployeeList";
import AdminEmployeeDetails from "./pages/admin/AdminEmployeeDetails";
import AdminEmployeeForm from "./pages/admin/AdminEmployeeForm";
import AdminPayroll from "./pages/admin/AdminPayroll";
import AdminAttendance from "./pages/admin/AdminAttendance";
import AdminLeaveManagement from "./pages/admin/AdminLeaveManagement";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Admin routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="orders" element={<AdminOrders />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="employees" element={<AdminEmployeeDashboard />} />
              <Route path="employees/list" element={<AdminEmployeeList />} />
              <Route path="employees/new" element={<AdminEmployeeForm />} />
              <Route path="employees/:id" element={<AdminEmployeeDetails />} />
              <Route path="employees/:id/edit" element={<AdminEmployeeForm />} />
              <Route path="employees/payroll" element={<AdminPayroll />} />
              <Route path="employees/attendance" element={<AdminAttendance />} />
              <Route path="employees/leaves" element={<AdminLeaveManagement />} />
            </Route>

            {/* Public routes with Layout */}
            <Route
              path="*"
              element={
                <Layout>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/:id" element={<ProductDetails />} />
                    <Route path="/farmer-guide" element={<FarmerGuide />} />
                    <Route path="/government-schemes" element={<GovernmentSchemes />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/auth" element={<Auth />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
                    <Route path="/employee-profile" element={<EmployeeProfile />} />
                    <Route path="/employee-attendance" element={<EmployeeAttendance />} />
                    <Route path="/employee-leaves" element={<EmployeeLeaves />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Layout>
              }
            />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
