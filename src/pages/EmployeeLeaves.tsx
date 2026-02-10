import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, Loader2, CalendarDays, Clock, Check, X } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const statusColors: Record<string, string> = {
  pending: "bg-accent/10 text-accent border-accent/20",
  approved: "bg-secondary/10 text-secondary border-secondary/20",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
};

const leaveTypeLabels: Record<string, string> = {
  casual: "Casual Leave", sick: "Sick Leave", earned: "Earned Leave",
  maternity: "Maternity Leave", paternity: "Paternity Leave", unpaid: "Unpaid Leave",
};

const EmployeeLeaves = () => {
  const { user, loading: authLoading, isEmployee } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [employeeId, setEmployeeId] = useState<string | null>(null);
  const [employeeProfile, setEmployeeProfile] = useState<any>(null);
  const [leaves, setLeaves] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [applyOpen, setApplyOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    leave_type: "casual",
    start_date: new Date().toISOString().split("T")[0],
    end_date: new Date().toISOString().split("T")[0],
    reason: "",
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
    const { data: leavesData } = await supabase.from("employee_leaves").select("*").eq("employee_id", emp.id).order("created_at", { ascending: false });
    setLeaves(leavesData ?? []);
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleApply = async () => {
    if (!employeeId) return;
    if (!form.start_date || !form.end_date) { toast({ title: "Error", description: "Please select dates.", variant: "destructive" }); return; }
    if (new Date(form.end_date) < new Date(form.start_date)) { toast({ title: "Error", description: "End date must be after start date.", variant: "destructive" }); return; }

    setSaving(true);
    const { error } = await supabase.from("employee_leaves").insert({
      employee_id: employeeId,
      leave_type: form.leave_type,
      start_date: form.start_date,
      end_date: form.end_date,
      reason: form.reason || null,
    });

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Leave Applied", description: "Your leave request has been submitted for review." });
      setApplyOpen(false);
      setForm({ leave_type: "casual", start_date: new Date().toISOString().split("T")[0], end_date: new Date().toISOString().split("T")[0], reason: "" });
      fetchData();
    }
    setSaving(false);
  };

  const getDays = (start: string, end: string) => Math.max(1, Math.ceil((new Date(end).getTime() - new Date(start).getTime()) / 86400000) + 1);

  const pendingCount = leaves.filter((l) => l.status === "pending").length;
  const approvedCount = leaves.filter((l) => l.status === "approved").length;

  if (authLoading || loading) return <div className="container py-20 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="container py-10 max-w-4xl">
      <Button variant="ghost" size="sm" onClick={() => navigate("/employee-profile")} className="mb-4"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Profile</Button>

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

      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold text-foreground">My Leaves</h1>
        <Button onClick={() => setApplyOpen(true)}><Plus className="mr-2 h-4 w-4" /> Apply for Leave</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Card className="p-4 stat-card-saffron animate-fade-in">
          <Clock className="h-6 w-6 text-accent mb-2" />
          <p className="text-xl font-bold text-foreground">{pendingCount}</p>
          <p className="text-xs text-muted-foreground">Pending</p>
        </Card>
        <Card className="p-4 stat-card-green animate-fade-in">
          <Check className="h-6 w-6 text-secondary mb-2" />
          <p className="text-xl font-bold text-foreground">{approvedCount}</p>
          <p className="text-xs text-muted-foreground">Approved</p>
        </Card>
        <Card className="p-4 stat-card-blue animate-fade-in">
          <CalendarDays className="h-6 w-6 text-primary mb-2" />
          <p className="text-xl font-bold text-foreground">{leaves.length}</p>
          <p className="text-xs text-muted-foreground">Total Applications</p>
        </Card>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>From</TableHead>
              <TableHead>To</TableHead>
              <TableHead>Days</TableHead>
              <TableHead>Reason</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Remarks</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leaves.map((l) => (
              <TableRow key={l.id}>
                <TableCell className="font-medium text-sm">{leaveTypeLabels[l.leave_type] || l.leave_type}</TableCell>
                <TableCell className="text-sm">{new Date(l.start_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</TableCell>
                <TableCell className="text-sm">{new Date(l.end_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</TableCell>
                <TableCell className="font-medium">{getDays(l.start_date, l.end_date)}</TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-[150px] truncate">{l.reason || "—"}</TableCell>
                <TableCell><Badge variant="outline" className={`capitalize ${statusColors[l.status] || ""}`}>{l.status}</Badge></TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-[150px] truncate">{l.admin_remarks || "—"}</TableCell>
              </TableRow>
            ))}
            {leaves.length === 0 && <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">No leave applications yet.</TableCell></TableRow>}
          </TableBody>
        </Table>
      </Card>

      {/* Apply Leave Dialog */}
      <Dialog open={applyOpen} onOpenChange={setApplyOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Apply for Leave</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Leave Type</Label>
              <Select value={form.leave_type} onValueChange={(v) => setForm({ ...form, leave_type: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(leaveTypeLabels).map(([key, label]) => (
                    <SelectItem key={key} value={key}>{label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Start Date</Label><Input type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} /></div>
              <div><Label>End Date</Label><Input type="date" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} /></div>
            </div>
            <div><Label>Reason</Label><Textarea value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} placeholder="Reason for leave..." rows={3} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setApplyOpen(false)}>Cancel</Button>
            <Button onClick={handleApply} disabled={saving}>{saving ? "Submitting..." : "Submit Leave Request"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EmployeeLeaves;
