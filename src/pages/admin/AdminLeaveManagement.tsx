import { useState, useEffect } from "react";
import { Loader2, Check, X, Clock, MessageSquare } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const statusColors: Record<string, string> = {
  pending: "bg-accent/10 text-accent border-accent/20",
  approved: "bg-secondary/10 text-secondary border-secondary/20",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
};

const leaveTypeLabels: Record<string, string> = {
  casual: "Casual Leave",
  sick: "Sick Leave",
  earned: "Earned Leave",
  maternity: "Maternity Leave",
  paternity: "Paternity Leave",
  unpaid: "Unpaid Leave",
};

const AdminLeaveManagement = () => {
  const [leaves, setLeaves] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [reviewLeave, setReviewLeave] = useState<any>(null);
  const [adminRemarks, setAdminRemarks] = useState("");
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const fetchLeaves = async () => {
    setLoading(true);
    const { data: leavesData } = await supabase
      .from("employee_leaves")
      .select("*")
      .order("created_at", { ascending: false });

    if (!leavesData) { setLoading(false); return; }

    const empIds = [...new Set(leavesData.map((l: any) => l.employee_id))];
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

    setLeaves(
      leavesData.map((l: any) => {
        const emp = empMap.get(l.employee_id);
        return {
          ...l,
          empCode: emp?.employee_id ?? "—",
          empName: emp ? profileMap.get(emp.user_id) ?? "—" : "—",
          empDept: emp?.department ?? "—",
        };
      })
    );
    setLoading(false);
  };

  useEffect(() => { fetchLeaves(); }, []);

  const handleReview = async (newStatus: string) => {
    if (!reviewLeave) return;
    setSaving(true);
    const { error } = await supabase
      .from("employee_leaves")
      .update({
        status: newStatus,
        admin_remarks: adminRemarks || null,
        reviewed_at: new Date().toISOString(),
      })
      .eq("id", reviewLeave.id);

    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Leave " + newStatus, description: `Leave request has been ${newStatus}.` });
      fetchLeaves();
    }
    setReviewLeave(null);
    setAdminRemarks("");
    setSaving(false);
  };

  const getDays = (start: string, end: string) => {
    const diff = new Date(end).getTime() - new Date(start).getTime();
    return Math.max(1, Math.ceil(diff / 86400000) + 1);
  };

  const pendingCount = leaves.filter((l) => l.status === "pending").length;
  const approvedCount = leaves.filter((l) => l.status === "approved").length;
  const rejectedCount = leaves.filter((l) => l.status === "rejected").length;

  const filtered = filterStatus === "all" ? leaves : leaves.filter((l) => l.status === filterStatus);

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">Leave Management</h2>
        <p className="text-muted-foreground text-sm">Review and manage employee leave requests</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <Card className="p-4 stat-card-saffron animate-fade-in cursor-pointer" onClick={() => setFilterStatus("pending")}>
          <Clock className="h-6 w-6 text-accent mb-2" />
          <p className="text-xl font-bold text-foreground">{pendingCount}</p>
          <p className="text-xs text-muted-foreground">Pending Requests</p>
        </Card>
        <Card className="p-4 stat-card-green animate-fade-in cursor-pointer" onClick={() => setFilterStatus("approved")}>
          <Check className="h-6 w-6 text-secondary mb-2" />
          <p className="text-xl font-bold text-foreground">{approvedCount}</p>
          <p className="text-xs text-muted-foreground">Approved</p>
        </Card>
        <Card className="p-4 stat-card-blue animate-fade-in cursor-pointer" onClick={() => setFilterStatus("rejected")}>
          <X className="h-6 w-6 text-primary mb-2" />
          <p className="text-xl font-bold text-foreground">{rejectedCount}</p>
          <p className="text-xs text-muted-foreground">Rejected</p>
        </Card>
      </div>

      <div className="flex gap-3 mb-6">
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Requests</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Leave Type</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((l) => (
                <TableRow key={l.id}>
                  <TableCell className="font-medium">{l.empName}</TableCell>
                  <TableCell className="text-muted-foreground">{l.empDept}</TableCell>
                  <TableCell className="text-sm">{leaveTypeLabels[l.leave_type] || l.leave_type}</TableCell>
                  <TableCell className="text-sm">{new Date(l.start_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</TableCell>
                  <TableCell className="text-sm">{new Date(l.end_date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}</TableCell>
                  <TableCell className="font-medium">{getDays(l.start_date, l.end_date)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground max-w-[150px] truncate">{l.reason || "—"}</TableCell>
                  <TableCell><Badge variant="outline" className={`capitalize ${statusColors[l.status] || ""}`}>{l.status}</Badge></TableCell>
                  <TableCell className="text-right">
                    {l.status === "pending" ? (
                      <Button size="sm" variant="outline" onClick={() => { setReviewLeave(l); setAdminRemarks(""); }}>
                        Review
                      </Button>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        {l.reviewed_at ? new Date(l.reviewed_at).toLocaleDateString("en-IN") : "—"}
                      </span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow><TableCell colSpan={9} className="text-center text-muted-foreground py-8">No leave requests found.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Review Dialog */}
      <Dialog open={!!reviewLeave} onOpenChange={(open) => !open && setReviewLeave(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Review Leave Request</DialogTitle>
          </DialogHeader>
          {reviewLeave && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-muted-foreground">Employee</p><p className="font-medium">{reviewLeave.empName}</p></div>
                <div><p className="text-muted-foreground">Type</p><p className="font-medium">{leaveTypeLabels[reviewLeave.leave_type] || reviewLeave.leave_type}</p></div>
                <div><p className="text-muted-foreground">From</p><p className="font-medium">{new Date(reviewLeave.start_date).toLocaleDateString("en-IN")}</p></div>
                <div><p className="text-muted-foreground">To</p><p className="font-medium">{new Date(reviewLeave.end_date).toLocaleDateString("en-IN")}</p></div>
                <div className="col-span-2"><p className="text-muted-foreground">Reason</p><p className="font-medium">{reviewLeave.reason || "No reason provided"}</p></div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Admin Remarks (optional)</p>
                <Textarea value={adminRemarks} onChange={(e) => setAdminRemarks(e.target.value)} placeholder="Add any remarks..." rows={2} />
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setReviewLeave(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => handleReview("rejected")} disabled={saving}>
              <X className="mr-1 h-4 w-4" /> Reject
            </Button>
            <Button onClick={() => handleReview("approved")} disabled={saving} className="bg-secondary hover:bg-secondary/90">
              <Check className="mr-1 h-4 w-4" /> Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminLeaveManagement;
