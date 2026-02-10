import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Building2, Briefcase, Calendar, Wallet, User, Loader2, ArrowLeft, ClipboardCheck, CalendarOff } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const statusColors: Record<string, string> = {
  active: "bg-secondary/10 text-secondary border-secondary/20",
  "on-leave": "bg-accent/10 text-accent border-accent/20",
  inactive: "bg-muted text-muted-foreground border-border",
  terminated: "bg-destructive/10 text-destructive border-destructive/20",
};

const EmployeeProfile = () => {
  const { user, loading: authLoading, isEmployee } = useAuth();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && (!user || !isEmployee)) navigate("/dashboard");
  }, [user, authLoading, isEmployee, navigate]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data: emp } = await supabase.from("employees").select("*").eq("user_id", user.id).maybeSingle();
      if (emp) {
        setEmployee(emp);
        const { data: prof } = await supabase.from("profiles").select("name, phone, address, avatar_url").eq("id", user.id).maybeSingle();
        setProfile(prof);
      }
      setLoading(false);
    })();
  }, [user]);

  if (authLoading || loading) return <div className="container py-20 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>;
  if (!employee) return <div className="container py-20 text-center"><p className="text-muted-foreground">No employee profile found.</p><Button variant="link" onClick={() => navigate("/dashboard")}>Go to Dashboard</Button></div>;

  const details = [
    { label: "Employee ID", value: employee.employee_id, icon: User },
    { label: "Department", value: employee.department, icon: Building2 },
    { label: "Designation", value: employee.designation, icon: Briefcase },
    { label: "Joining Date", value: new Date(employee.joining_date).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }), icon: Calendar },
    { label: "Salary", value: `₹${Number(employee.salary).toLocaleString("en-IN")}/month`, icon: Wallet },
    { label: "Employment Type", value: employee.employment_type, icon: Briefcase },
  ];

  return (
    <div className="container py-10 max-w-3xl">
      <div className="flex flex-wrap gap-2 mb-4">
        <Button variant="ghost" size="sm" onClick={() => navigate("/employee-dashboard")}><ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard</Button>
      </div>
      <Card className="overflow-hidden">
        <div className="india-flag-bar" />
        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-muted overflow-hidden flex items-center justify-center shrink-0 border-4 border-card shadow-lg">
              {employee.profile_image ? <img src={employee.profile_image} alt="" className="w-full h-full object-cover" /> : <span className="text-2xl font-bold text-muted-foreground">{(profile?.name ?? "?")[0]?.toUpperCase()}</span>}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="font-display text-2xl font-bold text-foreground">{profile?.name || "Employee"}</h1>
                <Badge variant="outline" className={`capitalize ${statusColors[employee.status] || ""}`}>{employee.status}</Badge>
              </div>
              <p className="text-muted-foreground">{employee.designation} • {employee.department}</p>
              <Separator className="my-4" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {details.map((d) => (<div key={d.label} className="flex items-start gap-3"><d.icon className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" /><div><p className="text-xs text-muted-foreground">{d.label}</p><p className="text-sm font-medium text-foreground capitalize">{d.value}</p></div></div>))}
              </div>
              {(profile?.phone || profile?.address) && (<><Separator className="my-4" /><div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{profile?.phone && <div><p className="text-xs text-muted-foreground">Phone</p><p className="text-sm font-medium text-foreground">{profile.phone}</p></div>}{profile?.address && <div><p className="text-xs text-muted-foreground">Address</p><p className="text-sm font-medium text-foreground">{profile.address}</p></div>}</div></>)}
              <Separator className="my-4" />
              <div className="flex gap-3">
                <Link to="/employee-attendance"><Button variant="outline" size="sm"><ClipboardCheck className="mr-2 h-4 w-4" /> My Attendance</Button></Link>
                <Link to="/employee-leaves"><Button variant="outline" size="sm"><CalendarOff className="mr-2 h-4 w-4" /> My Leaves</Button></Link>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EmployeeProfile;
