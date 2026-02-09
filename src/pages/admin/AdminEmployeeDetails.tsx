import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Pencil, Building2, Briefcase, Calendar, Wallet, Loader2, User } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/integrations/supabase/client";

const statusColors: Record<string, string> = {
  active: "bg-secondary/10 text-secondary border-secondary/20",
  "on-leave": "bg-accent/10 text-accent border-accent/20",
  inactive: "bg-muted text-muted-foreground border-border",
  terminated: "bg-destructive/10 text-destructive border-destructive/20",
};

const AdminEmployeeDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      if (!id) return;
      const { data: emp } = await supabase.from("employees").select("*").eq("id", id).maybeSingle();
      if (emp) {
        setEmployee(emp);
        const { data: prof } = await supabase.from("profiles").select("name, phone, address, avatar_url").eq("id", emp.user_id).maybeSingle();
        setProfile(prof);
      }
      setLoading(false);
    };
    fetch();
  }, [id]);

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>;
  if (!employee) return <div className="text-center py-20"><p className="text-muted-foreground">Employee not found.</p><Link to="/admin/employees/list" className="text-primary text-sm mt-2 inline-block">← Back to list</Link></div>;

  const details = [
    { label: "Employee ID", value: employee.employee_id, icon: User },
    { label: "Department", value: employee.department, icon: Building2 },
    { label: "Designation", value: employee.designation, icon: Briefcase },
    { label: "Joining Date", value: new Date(employee.joining_date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }), icon: Calendar },
    { label: "Salary", value: `₹${Number(employee.salary).toLocaleString("en-IN")}/month`, icon: Wallet },
    { label: "Employment Type", value: employee.employment_type, icon: Briefcase },
  ];

  return (
    <div className="max-w-4xl">
      <Button variant="ghost" size="sm" onClick={() => navigate("/admin/employees/list")} className="mb-4"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Employees</Button>
      <Card className="overflow-hidden">
        <div className="india-flag-bar" />
        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-muted overflow-hidden flex items-center justify-center shrink-0 border-4 border-card shadow-lg">
              {employee.profile_image ? <img src={employee.profile_image} alt="" className="w-full h-full object-cover" /> : <span className="text-2xl font-bold text-muted-foreground">{(profile?.name ?? "?")[0]?.toUpperCase()}</span>}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div><h2 className="font-display text-2xl font-bold text-foreground">{profile?.name || "Unnamed Employee"}</h2><p className="text-muted-foreground">{employee.designation} • {employee.department}</p></div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={`capitalize ${statusColors[employee.status] || ""}`}>{employee.status}</Badge>
                  <Button size="sm" onClick={() => navigate(`/admin/employees/${id}/edit`)}><Pencil className="mr-2 h-3 w-3" /> Edit</Button>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {details.map((d) => (<div key={d.label} className="flex items-start gap-3"><d.icon className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" /><div><p className="text-xs text-muted-foreground">{d.label}</p><p className="text-sm font-medium text-foreground capitalize">{d.value}</p></div></div>))}
              </div>
              {(profile?.phone || profile?.address) && (<><Separator className="my-4" /><div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{profile?.phone && <div><p className="text-xs text-muted-foreground">Phone</p><p className="text-sm font-medium text-foreground">{profile.phone}</p></div>}{profile?.address && <div><p className="text-xs text-muted-foreground">Address</p><p className="text-sm font-medium text-foreground">{profile.address}</p></div>}</div></>)}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AdminEmployeeDetails;
