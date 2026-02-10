import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, ClipboardCheck, Loader2, LogIn, LogOut } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const statusColors: Record<string, string> = {
  present: "bg-secondary/10 text-secondary border-secondary/20",
  absent: "bg-destructive/10 text-destructive border-destructive/20",
  "half-day": "bg-accent/10 text-accent border-accent/20",
  late: "bg-primary/10 text-primary border-primary/20",
};

const EmployeeAttendance = () => {
  const { user, loading: authLoading, isEmployee } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [employeeId, setEmployeeId] = useState<string | null>(null);
  const [employeeProfile, setEmployeeProfile] = useState<any>(null);
  const [todayRecord, setTodayRecord] = useState<any>(null);
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  });

  useEffect(() => {
    if (!authLoading && (!user || !isEmployee)) navigate("/dashboard");
  }, [user, authLoading, isEmployee, navigate]);

  const fetchData = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    // Fetch employee and profile
    const { data: emp } = await supabase.from("employees").select("id, user_id, employee_id, department").eq("user_id", user.id).maybeSingle();
    if (!emp) { setLoading(false); return; }
    setEmployeeId(emp.id);
    const { data: profile } = await supabase.from("profiles").select("id, name").eq("id", emp.user_id).maybeSingle();
    setEmployeeProfile({ ...emp, name: profile?.name ?? "" });

    const today = new Date().toISOString().split("T")[0];
    const { data: todayData } = await supabase.from("employee_attendance").select("*").eq("employee_id", emp.id).eq("date", today).maybeSingle();
    setTodayRecord(todayData);

    const [year, month] = selectedMonth.split("-").map(Number);
    const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
    const endDate = new Date(year, month, 0).toISOString().split("T")[0];
    const { data: monthData } = await supabase.from("employee_attendance").select("*").eq("employee_id", emp.id).gte("date", startDate).lte("date", endDate).order("date", { ascending: false });
    setRecords(monthData ?? []);
    setLoading(false);
  }, [user, selectedMonth]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleCheckIn = async () => {
    if (!employeeId) return;
    setActing(true);
    const today = new Date().toISOString().split("T")[0];
    const { error } = await supabase.from("employee_attendance").insert({
      employee_id: employeeId,
      date: today,
      check_in: new Date().toISOString(),
      status: "present",
    });
    if (error) {
      toast({ title: "Error", description: error.message.includes("duplicate") ? "You have already checked in today." : error.message, variant: "destructive" });
    } else {
      toast({ title: "Checked In!", description: `Check-in recorded at ${new Date().toLocaleTimeString("en-IN")}` });
      fetchData();
    }
    setActing(false);
  };

  const handleCheckOut = async () => {
    if (!todayRecord) return;
    setActing(true);
    const { error } = await supabase.from("employee_attendance").update({
      check_out: new Date().toISOString(),
    }).eq("id", todayRecord.id);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Checked Out!", description: `Check-out recorded at ${new Date().toLocaleTimeString("en-IN")}` });
      fetchData();
    }
    setActing(false);
  };

  const formatTime = (ts: string | null) => ts ? new Date(ts).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }) : "—";

  const presentDays = records.filter((r) => r.status === "present").length;
  const totalDays = records.length;

  if (authLoading || loading) return <div className="container py-20 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="container py-10 max-w-4xl">
      <Button variant="ghost" size="sm" onClick={() => navigate("/employee-profile")} className="mb-4"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Profile</Button>

      <h1 className="font-display text-2xl font-bold text-foreground mb-6">My Attendance</h1>

      {/* Employee Info */}
      {employeeProfile && (
        <Card className="p-4 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1">
              <div className="font-semibold text-lg text-foreground">{employeeProfile.name}</div>
              <div className="text-sm text-muted-foreground">{employeeProfile.employee_id} • {employeeProfile.department}</div>
            </div>
          </div>
        </Card>
      )}

      {/* Check-in/out card */}
      <Card className="p-6 mb-8 overflow-hidden">
        <div className="india-flag-bar -mx-6 -mt-6 mb-4" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-lg font-semibold text-foreground">Today — {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</p>
            {todayRecord ? (
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <span><Clock className="inline h-3 w-3 mr-1" />In: {formatTime(todayRecord.check_in)}</span>
                {todayRecord.check_out && <span><Clock className="inline h-3 w-3 mr-1" />Out: {formatTime(todayRecord.check_out)}</span>}
                <Badge variant="outline" className={`capitalize ${statusColors[todayRecord.status] || ""}`}>{todayRecord.status}</Badge>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground mt-1">You haven't checked in yet today.</p>
            )}
          </div>
          <div className="flex gap-2">
            {!todayRecord && (
              <Button onClick={handleCheckIn} disabled={acting} className="bg-secondary hover:bg-secondary/90">
                <LogIn className="mr-2 h-4 w-4" /> {acting ? "Checking in..." : "Check In"}
              </Button>
            )}
            {todayRecord && !todayRecord.check_out && (
              <Button onClick={handleCheckOut} disabled={acting} variant="destructive">
                <LogOut className="mr-2 h-4 w-4" /> {acting ? "Checking out..." : "Check Out"}
              </Button>
            )}
            {todayRecord?.check_out && (
              <Badge variant="outline" className="text-sm py-2 px-4 bg-secondary/10 text-secondary">
                ✓ Day Complete
              </Badge>
            )}
          </div>
        </div>
      </Card>

      {/* Monthly summary */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <h2 className="font-semibold text-foreground">Monthly History</h2>
          <span className="text-sm text-muted-foreground">{presentDays}/{totalDays} days present</span>
        </div>
        <Input type="month" value={selectedMonth} onChange={(e) => setSelectedMonth(e.target.value)} className="w-[160px]" />
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Check In</TableHead>
              <TableHead>Check Out</TableHead>
              <TableHead>Hours</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {records.map((r) => {
              const hours = r.check_in && r.check_out ? ((new Date(r.check_out).getTime() - new Date(r.check_in).getTime()) / 3600000).toFixed(1) : "—";
              return (
                <TableRow key={r.id}>
                  <TableCell className="font-medium">{new Date(r.date).toLocaleDateString("en-IN", { weekday: "short", day: "2-digit", month: "short" })}</TableCell>
                  <TableCell><Clock className="inline h-3 w-3 mr-1 text-muted-foreground" />{formatTime(r.check_in)}</TableCell>
                  <TableCell><Clock className="inline h-3 w-3 mr-1 text-muted-foreground" />{formatTime(r.check_out)}</TableCell>
                  <TableCell className="font-medium">{hours}h</TableCell>
                  <TableCell><Badge variant="outline" className={`capitalize ${statusColors[r.status] || ""}`}>{r.status}</Badge></TableCell>
                </TableRow>
              );
            })}
            {records.length === 0 && <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No attendance records for this month.</TableCell></TableRow>}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default EmployeeAttendance;
