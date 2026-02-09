import { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import {
  Package, ShoppingBag, Users, LayoutDashboard, ArrowLeft,
  UserCheck, Wallet, Building2, ClipboardCheck, CalendarOff,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/contexts/AuthContext";
import {
  SidebarProvider, Sidebar, SidebarContent, SidebarGroup,
  SidebarGroupLabel, SidebarGroupContent, SidebarMenu,
  SidebarMenuItem, SidebarMenuButton, SidebarHeader,
  SidebarFooter, SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const mainNavItems = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "Products", url: "/admin/products", icon: Package },
  { title: "Orders", url: "/admin/orders", icon: ShoppingBag },
  { title: "Users", url: "/admin/users", icon: Users },
];

const employeeNavItems = [
  { title: "Employee Dashboard", url: "/admin/employees", icon: Building2 },
  { title: "Employee List", url: "/admin/employees/list", icon: UserCheck },
  { title: "Attendance", url: "/admin/employees/attendance", icon: ClipboardCheck },
  { title: "Leave Management", url: "/admin/employees/leaves", icon: CalendarOff },
  { title: "Payroll", url: "/admin/employees/payroll", icon: Wallet },
];

const AdminLayout = () => {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      navigate("/", { replace: true });
    }
  }, [user, isAdmin, loading, navigate]);

  if (loading || !user || !isAdmin) return null;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <Sidebar collapsible="icon">
          <SidebarHeader className="p-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full tricolor-gradient flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-xs">NFL</span>
              </div>
              <span className="font-display font-bold text-sm text-sidebar-foreground group-data-[collapsible=icon]:hidden">
                Admin Panel
              </span>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Management</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {mainNavItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild tooltip={item.title}>
                        <NavLink to={item.url} end={item.url === "/admin"}
                          className="flex items-center gap-2"
                          activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium">
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>HR & Employees</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {employeeNavItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild tooltip={item.title}>
                        <NavLink to={item.url} end={item.url === "/admin/employees"}
                          className="flex items-center gap-2"
                          activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium">
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="p-4">
            <Link to="/">
              <Button variant="ghost" size="sm" className="w-full justify-start gap-2 group-data-[collapsible=icon]:justify-center">
                <ArrowLeft className="h-4 w-4" />
                <span className="group-data-[collapsible=icon]:hidden">Back to Site</span>
              </Button>
            </Link>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 overflow-auto">
          <header className="h-14 border-b flex items-center px-4 gap-4 bg-background">
            <SidebarTrigger />
            <h1 className="font-display font-semibold text-foreground">NFL Bathinda Admin</h1>
          </header>
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default AdminLayout;
