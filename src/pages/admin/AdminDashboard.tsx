import { useEffect, useState } from "react";
import { Package, ShoppingBag, Users, TrendingUp, UserCheck, Building2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

const AdminDashboard = () => {
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0, revenue: 0, employees: 0, departments: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      const [productsRes, ordersRes, usersRes, employeesRes] = await Promise.all([
        supabase.from("products").select("id", { count: "exact", head: true }),
        supabase.from("orders").select("id, total_amount"),
        supabase.from("profiles").select("id", { count: "exact", head: true }),
        supabase.from("employees").select("department, status"),
      ]);
      const revenue = (ordersRes.data ?? []).reduce((sum: number, o: any) => sum + (o.total_amount || 0), 0);
      const departments = new Set((employeesRes.data ?? []).map((e: any) => e.department));
      setStats({ products: productsRes.count ?? 0, orders: ordersRes.data?.length ?? 0, users: usersRes.count ?? 0, revenue, employees: employeesRes.data?.length ?? 0, departments: departments.size });
    };
    fetchStats();
  }, []);

  const cards = [
    { label: "Total Products", value: stats.products, icon: Package, className: "stat-card-saffron", iconColor: "text-accent" },
    { label: "Total Orders", value: stats.orders, icon: ShoppingBag, className: "stat-card-blue", iconColor: "text-primary" },
    { label: "Registered Users", value: stats.users, icon: Users, className: "stat-card-green", iconColor: "text-secondary" },
    { label: "Total Revenue", value: `₹${stats.revenue.toLocaleString("en-IN")}`, icon: TrendingUp, className: "stat-card-saffron", iconColor: "text-accent" },
    { label: "Total Employees", value: stats.employees, icon: UserCheck, className: "stat-card-blue", iconColor: "text-primary" },
    { label: "Departments", value: stats.departments, icon: Building2, className: "stat-card-green", iconColor: "text-secondary" },
  ];

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-foreground mb-6">Dashboard Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card) => (
          <Card key={card.label} className={`p-6 ${card.className} animate-fade-in`}>
            <div className="flex items-center justify-between mb-4"><card.icon className={`h-8 w-8 ${card.iconColor}`} /></div>
            <p className="text-2xl font-bold text-foreground">{card.value}</p>
            <p className="text-sm text-muted-foreground">{card.label}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
