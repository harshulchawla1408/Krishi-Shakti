import { useState, useEffect } from "react";
import { Loader2, Search, ClipboardCheck, Clock, CalendarDays } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";

const statusColors: Record<string, string> = {
  present: "bg-secondary/10 text-secondary border-secondary/20",
  absent: "bg-destructive/10 text-destructive border-destructive/20",
  "half-day": "bg-accent/10 text-accent border-accent/20",
  late: "bg-primary/10 text-primary border-primary/20",
};

const AdminAttendance = () => {
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
  });

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      const [year, month] = selectedMonth.split("-").map(Number);
      const startDate = `${year}-${String(month).padStart(2, "0")}-01`;
      const endDate = new Date(year, month, 0).toISOString().split("T")[0];

      const { data: attendance } = await supabase
        .from("employee_attendance")
        .select("*")
        .gte("date", startDate)
        .lte("date", endDate)
        .order("date", { ascending: false });

      if (!attendance) { setLoading(false); return; }

      const empIds = [...new Set(attendance.map((a: any) => a.employee_id))];
      const { data: employees } = await supabase
        .from("employees")
        .select("id, employee_id, user_id, department")
        .in("id", empIds.length > 0 ? empIds : ["__none__"]);

      const userIds = (employees ?? []).map((e: any) => e.user_id);
      const { data: profiles } = await supabase
        .from("profiles")
        .select("id, name")
        .in("id", userIds.length > 0 ? userIds : ["__none__"]);

      const empMap = new Map((employees ?? []).map((e: any) => [e.id, e]));
      const profileMap = new Map((profiles ?? []).map((p: any) => [p.id, p.name]));

      setRecords(
        attendance.map((a: any) => {
          const emp = empMap.get(a.employee_id);
          return {
            ...a,
            empCode: emp?.employee_id ?? "—",
            empName: emp ? profileMap.get(emp.user_id) ?? "—" : "—",
            empDept: emp?.department ?? "—",
          };
        })
      );
      setLoading(false);
    };
    fetch();
  }, [selectedMonth]);

  const summary = records.reduce(
    (acc, r) => {
      acc.total++;
      if (r.status === "present") acc.present++;
      else if (r.status === "absent") acc.absent++;
      else if (r.status === "late") acc.late++;
      return acc;
    },
    { total: 0, present: 0, absent: 0, late: 0 }
  );

  const filtered = records.filter(
    (r) =>
      r.empName.toLowerCase().includes(search.toLowerCase()) ||
      r.empCode.toLowerCase().includes(search.toLowerCase())
  );

  const formatTime = (ts: string | null) => {
    if (!ts) return "—";
    return new Date(ts).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">Attendance Overview</h2>
        <p className="text-muted-foreground text-sm">Employee attendance tracking & reports</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <Card className="p-4 stat-card-blue animate-fade-in">
          <ClipboardCheck className="h-6 w-6 text-primary mb-2" />
          <p className="text-xl font-bold text-foreground">{summary.total}</p>
          <p className="text-xs text-muted-foreground">Total Records</p>
        </Card>
        <Card className="p-4 stat-card-green animate-fade-in">
          <p className="text-xl font-bold text-foreground">{summary.present}</p>
          <p className="text-xs text-muted-foreground">Present</p>
        </Card>
        <Card className="p-4 stat-card-saffron animate-fade-in">
          <p className="text-xl font-bold text-foreground">{summary.absent}</p>
          <p className="text-xs text-muted-foreground">Absent</p>
        </Card>
        <Card className="p-4 animate-fade-in">
          <p className="text-xl font-bold text-foreground">{summary.late}</p>
          <p className="text-xs text-muted-foreground">Late</p>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by name or employee ID..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="w-[180px]"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Employee</TableHead>
                <TableHead>ID</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Check In</TableHead>
                <TableHead>Check Out</TableHead>
                <TableHead>Hours</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((r) => {
                const hours = r.check_in && r.check_out
                  ? ((new Date(r.check_out).getTime() - new Date(r.check_in).getTime()) / 3600000).toFixed(1)
                  : "—";
                return (
                  <TableRow key={r.id}>
                    <TableCell className="text-sm">{new Date(r.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</TableCell>
                    <TableCell className="font-medium">{r.empName}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{r.empCode}</TableCell>
                    <TableCell className="text-muted-foreground">{r.empDept}</TableCell>
                    <TableCell className="text-sm"><Clock className="inline h-3 w-3 mr-1 text-muted-foreground" />{formatTime(r.check_in)}</TableCell>
                    <TableCell className="text-sm"><Clock className="inline h-3 w-3 mr-1 text-muted-foreground" />{formatTime(r.check_out)}</TableCell>
                    <TableCell className="text-sm font-medium">{hours}h</TableCell>
                    <TableCell><Badge variant="outline" className={`capitalize ${statusColors[r.status] || ""}`}>{r.status}</Badge></TableCell>
                  </TableRow>
                );
              })}
              {filtered.length === 0 && (
                <TableRow><TableCell colSpan={8} className="text-center text-muted-foreground py-8">No attendance records for this month.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </Card>
      )}
    </div>
  );
};

export default AdminAttendance;
