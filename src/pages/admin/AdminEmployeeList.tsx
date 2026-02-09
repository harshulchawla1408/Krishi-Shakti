import { useState, useEffect } from "react";
import { Loader2, Search, Plus, Eye, Pencil, Trash2, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface Employee {
  id: string; user_id: string; employee_id: string; profile_image: string | null;
  department: string; designation: string; salary: number; joining_date: string;
  employment_type: string; status: string; profileName: string | null;
}

const statusColors: Record<string, string> = {
  active: "bg-secondary/10 text-secondary border-secondary/20",
  "on-leave": "bg-accent/10 text-accent border-accent/20",
  inactive: "bg-muted text-muted-foreground border-border",
  terminated: "bg-destructive/10 text-destructive border-destructive/20",
};

const AdminEmployeeList = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [convertDialogOpen, setConvertDialogOpen] = useState(false);
  const [availableUsers, setAvailableUsers] = useState<{ id: string; name: string | null }[]>([]);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [converting, setConverting] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const fetchEmployees = async () => {
    setLoading(true);
    const { data: empData } = await supabase.from("employees").select("*").order("created_at", { ascending: false });
    if (!empData) { setLoading(false); return; }
    const userIds = empData.map((e: any) => e.user_id);
    const { data: profiles } = await supabase.from("profiles").select("id, name").in("id", userIds.length > 0 ? userIds : ["__none__"]);
    const profileMap = new Map((profiles ?? []).map((p: any) => [p.id, p.name]));
    setEmployees(empData.map((e: any) => ({ ...e, profileName: profileMap.get(e.user_id) ?? null })));
    setLoading(false);
  };

  useEffect(() => { fetchEmployees(); }, []);

  const openConvertDialog = async () => {
    const { data: empData } = await supabase.from("employees").select("user_id");
    const existingUserIds = new Set((empData ?? []).map((e: any) => e.user_id));
    const { data: profiles } = await supabase.from("profiles").select("id, name").order("created_at", { ascending: false });
    setAvailableUsers((profiles ?? []).filter((p: any) => !existingUserIds.has(p.id)).map((p: any) => ({ id: p.id, name: p.name })));
    setSelectedUserId("");
    setConvertDialogOpen(true);
  };

  const convertToEmployee = async () => {
    if (!selectedUserId) return;
    setConverting(true);
    const { error: empError } = await supabase.from("employees").insert({ user_id: selectedUserId, employee_id: "", department: "General", designation: "Staff", salary: 0 });
    if (empError) { toast({ title: "Error", description: empError.message, variant: "destructive" }); setConverting(false); return; }
    await supabase.from("user_roles").insert({ user_id: selectedUserId, role: "employee" as any });
    toast({ title: "Success", description: "User converted to employee." });
    setConvertDialogOpen(false); setConverting(false); fetchEmployees();
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const emp = employees.find((e) => e.id === deleteId);
    const { error } = await supabase.from("employees").delete().eq("id", deleteId);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); }
    else { if (emp) await supabase.from("user_roles").delete().eq("user_id", emp.user_id).eq("role", "employee" as any); toast({ title: "Employee Removed" }); fetchEmployees(); }
    setDeleteId(null);
  };

  const departments = [...new Set(employees.map((e) => e.department))];
  const filtered = employees.filter((e) => {
    const matchesSearch = (e.profileName?.toLowerCase() ?? "").includes(search.toLowerCase()) || e.employee_id.toLowerCase().includes(search.toLowerCase()) || e.designation.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (filterDept === "all" || e.department === filterDept) && (filterStatus === "all" || e.status === filterStatus);
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-foreground">Employees</h2>
          <p className="text-muted-foreground text-sm">Manage NFL Bathinda staff</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={openConvertDialog}><UserPlus className="mr-2 h-4 w-4" /> Convert User</Button>
          <Button onClick={() => navigate("/admin/employees/new")}><Plus className="mr-2 h-4 w-4" /> Add Employee</Button>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by name, ID, or designation..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        <Select value={filterDept} onValueChange={setFilterDept}>
          <SelectTrigger className="w-[180px]"><SelectValue placeholder="Department" /></SelectTrigger>
          <SelectContent><SelectItem value="all">All Departments</SelectItem>{departments.map((d) => (<SelectItem key={d} value={d}>{d}</SelectItem>))}</SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent><SelectItem value="all">All Status</SelectItem><SelectItem value="active">Active</SelectItem><SelectItem value="on-leave">On Leave</SelectItem><SelectItem value="inactive">Inactive</SelectItem><SelectItem value="terminated">Terminated</SelectItem></SelectContent>
        </Select>
      </div>

      {loading ? (<div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>) : (
        <Card><Table><TableHeader><TableRow>
          <TableHead>Employee</TableHead><TableHead>ID</TableHead><TableHead>Department</TableHead><TableHead>Designation</TableHead><TableHead>Type</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead>
        </TableRow></TableHeader><TableBody>
          {filtered.map((emp) => (
            <TableRow key={emp.id}>
              <TableCell><div className="flex items-center gap-3"><div className="w-9 h-9 rounded-full bg-muted overflow-hidden flex items-center justify-center shrink-0">{emp.profile_image ? <img src={emp.profile_image} alt="" className="w-full h-full object-cover" /> : <span className="text-xs font-bold text-muted-foreground">{(emp.profileName ?? "?")[0]?.toUpperCase()}</span>}</div><span className="font-medium">{emp.profileName || "—"}</span></div></TableCell>
              <TableCell className="font-mono text-xs text-muted-foreground">{emp.employee_id}</TableCell>
              <TableCell>{emp.department}</TableCell>
              <TableCell className="text-muted-foreground">{emp.designation}</TableCell>
              <TableCell><span className="capitalize text-xs">{emp.employment_type}</span></TableCell>
              <TableCell><Badge variant="outline" className={`capitalize ${statusColors[emp.status] || ""}`}>{emp.status}</Badge></TableCell>
              <TableCell className="text-right"><div className="flex justify-end gap-1">
                <Button variant="ghost" size="icon" onClick={() => navigate(`/admin/employees/${emp.id}`)}><Eye className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => navigate(`/admin/employees/${emp.id}/edit`)}><Pencil className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => setDeleteId(emp.id)}><Trash2 className="h-4 w-4" /></Button>
              </div></TableCell>
            </TableRow>
          ))}
          {filtered.length === 0 && <TableRow><TableCell colSpan={7} className="text-center text-muted-foreground py-8">No employees found.</TableCell></TableRow>}
        </TableBody></Table></Card>
      )}

      <Dialog open={convertDialogOpen} onOpenChange={setConvertDialogOpen}>
        <DialogContent><DialogHeader><DialogTitle>Convert User to Employee</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground mb-4">Select a registered user to convert into an NFL Bathinda employee.</p>
          {availableUsers.length === 0 ? <p className="text-sm text-muted-foreground py-4 text-center">No available users to convert.</p> : (
            <Select value={selectedUserId} onValueChange={setSelectedUserId}><SelectTrigger><SelectValue placeholder="Select a user..." /></SelectTrigger><SelectContent>{availableUsers.map((u) => (<SelectItem key={u.id} value={u.id}>{u.name || u.id.slice(0, 8)}</SelectItem>))}</SelectContent></Select>
          )}
          <DialogFooter><Button variant="outline" onClick={() => setConvertDialogOpen(false)}>Cancel</Button><Button onClick={convertToEmployee} disabled={!selectedUserId || converting}>{converting ? "Converting..." : "Convert to Employee"}</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Remove Employee</AlertDialogTitle><AlertDialogDescription>This will remove the employee record and their employee role. The user account will remain.</AlertDialogDescription></AlertDialogHeader>
          <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Remove</AlertDialogAction></AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminEmployeeList;
