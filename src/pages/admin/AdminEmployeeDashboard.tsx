import { useEffect, useState } from "react";
import { Users, Building2, Wallet, UserMinus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";

const AdminEmployeeDashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0, totalDepartments: 0, monthlyPayroll: 0, onLeave: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const { data: employees } = await supabase
        .from("employees").select("department, salary, status");
      if (!employees) return;
      const departments = new Set(employees.map((e: any) => e.department));
      const payroll = employees.filter((e: any) => e.status === "active")
        .reduce((sum: number, e: any) => sum + (e.salary || 0), 0);
      const onLeave = employees.filter((e: any) => e.status === "on-leave").length;
      setStats({ totalEmployees: employees.length, totalDepartments: departments.size, monthlyPayroll: payroll, onLeave });
    };
    fetchStats();
  }, []);

  const cards = [
    { label: "Total Employees", value: stats.totalEmployees, icon: Users, className: "stat-card-saffron", iconColor: "text-accent" },
    { label: "Departments", value: stats.totalDepartments, icon: Building2, className: "stat-card-blue", iconColor: "text-primary" },
    { label: "Monthly Payroll", value: `₹${stats.monthlyPayroll.toLocaleString("en-IN")}`, icon: Wallet, className: "stat-card-green", iconColor: "text-secondary" },
    { label: "On Leave", value: stats.onLeave, icon: UserMinus, className: "stat-card-saffron", iconColor: "text-accent" },
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">Employee Dashboard</h2>
        <p className="text-muted-foreground text-sm mt-1">NFL Bathinda Staff Overview</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <Card key={card.label} className={`p-6 ${card.className} animate-fade-in`}>
            <div className="flex items-center justify-between mb-4">
              <card.icon className={`h-8 w-8 ${card.iconColor}`} />
            </div>
            <p className="text-2xl font-bold text-foreground">{card.value}</p>
            <p className="text-sm text-muted-foreground">{card.label}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminEmployeeDashboard;
