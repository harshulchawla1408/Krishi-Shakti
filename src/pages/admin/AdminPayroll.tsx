import { useState, useEffect } from "react";
import { Loader2, Wallet } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";

const AdminPayroll = () => {
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: employees } = await supabase.from("employees").select("*").order("department");
      if (!employees) { setLoading(false); return; }
      const userIds = employees.map((e: any) => e.user_id);
      const { data: profiles } = await supabase.from("profiles").select("id, name").in("id", userIds.length > 0 ? userIds : ["__none__"]);
      const profileMap = new Map((profiles ?? []).map((p: any) => [p.id, p.name]));
      setEntries(employees.map((e: any) => ({ ...e, name: profileMap.get(e.user_id) ?? null })));
      setLoading(false);
    })();
  }, []);

  const activeEntries = entries.filter((e) => e.status === "active");
  const totalPayroll = activeEntries.reduce((sum: number, e: any) => sum + e.salary, 0);
  const deptPayroll = activeEntries.reduce((acc: Record<string, number>, e: any) => { acc[e.department] = (acc[e.department] || 0) + e.salary; return acc; }, {});

  return (
    <div>
      <div className="mb-6"><h2 className="font-display text-2xl font-bold text-foreground">Payroll Overview</h2><p className="text-muted-foreground text-sm">Monthly salary summary</p></div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 stat-card-saffron animate-fade-in"><Wallet className="h-8 w-8 text-accent mb-3" /><p className="text-2xl font-bold text-foreground">₹{totalPayroll.toLocaleString("en-IN")}</p><p className="text-sm text-muted-foreground">Total Monthly Payroll</p></Card>
        <Card className="p-6 stat-card-blue animate-fade-in"><p className="text-2xl font-bold text-foreground">{activeEntries.length}</p><p className="text-sm text-muted-foreground">Active Employees on Payroll</p></Card>
        <Card className="p-6 stat-card-green animate-fade-in"><p className="text-2xl font-bold text-foreground">₹{activeEntries.length > 0 ? Math.round(totalPayroll / activeEntries.length).toLocaleString("en-IN") : 0}</p><p className="text-sm text-muted-foreground">Average Salary</p></Card>
      </div>
      {Object.keys(deptPayroll).length > 0 && (<div className="mb-8"><h3 className="font-semibold text-foreground mb-3">Department-wise Payroll</h3><div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">{Object.entries(deptPayroll).sort(([, a], [, b]) => (b as number) - (a as number)).map(([dept, amount]) => (<Card key={dept} className="p-4"><p className="text-xs text-muted-foreground mb-1">{dept}</p><p className="font-bold text-foreground">₹{(amount as number).toLocaleString("en-IN")}</p></Card>))}</div></div>)}
      {loading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div> : (
        <Card><Table><TableHeader><TableRow><TableHead>Employee ID</TableHead><TableHead>Name</TableHead><TableHead>Department</TableHead><TableHead>Designation</TableHead><TableHead>Type</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Monthly Salary</TableHead></TableRow></TableHeader><TableBody>
          {entries.map((e: any) => (<TableRow key={e.id} className={e.status !== "active" ? "opacity-50" : ""}><TableCell className="font-mono text-xs">{e.employee_id}</TableCell><TableCell className="font-medium">{e.name || "—"}</TableCell><TableCell>{e.department}</TableCell><TableCell className="text-muted-foreground">{e.designation}</TableCell><TableCell className="capitalize text-xs">{e.employment_type}</TableCell><TableCell><Badge variant="outline" className="capitalize">{e.status}</Badge></TableCell><TableCell className="text-right font-semibold">₹{e.salary.toLocaleString("en-IN")}</TableCell></TableRow>))}
          {entries.length === 0 && <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">No employees found.</TableCell></TableRow>}
        </TableBody></Table></Card>
      )}
    </div>
  );
};

export default AdminPayroll;
