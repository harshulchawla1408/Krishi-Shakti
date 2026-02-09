import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const defaultForm = { user_id: "", department: "General", designation: "Staff", salary: "0", joining_date: new Date().toISOString().split("T")[0], employment_type: "full-time", status: "active" };
const departments = ["General", "Production", "Maintenance", "Administration", "Finance", "HR", "Marketing", "Quality Control", "Safety", "IT"];

const AdminEmployeeForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const { toast } = useToast();
  const [form, setForm] = useState(defaultForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(isEdit);
  const [availableUsers, setAvailableUsers] = useState<{ id: string; name: string | null }[]>([]);
  const [employeeName, setEmployeeName] = useState("");

  useEffect(() => {
    if (isEdit) {
      (async () => {
        const { data: emp } = await supabase.from("employees").select("*").eq("id", id).maybeSingle();
        if (emp) {
          setForm({ user_id: emp.user_id, department: emp.department, designation: emp.designation, salary: String(emp.salary), joining_date: emp.joining_date, employment_type: emp.employment_type, status: emp.status });
          const { data: prof } = await supabase.from("profiles").select("name").eq("id", emp.user_id).maybeSingle();
          setEmployeeName(prof?.name ?? "");
        }
        setLoading(false);
      })();
    } else {
      (async () => {
        const { data: empData } = await supabase.from("employees").select("user_id");
        const existing = new Set((empData ?? []).map((e: any) => e.user_id));
        const { data: profiles } = await supabase.from("profiles").select("id, name").order("created_at", { ascending: false });
        setAvailableUsers((profiles ?? []).filter((p: any) => !existing.has(p.id)).map((p: any) => ({ id: p.id, name: p.name })));
      })();
    }
  }, [id, isEdit]);

  const handleSave = async () => {
    if (!isEdit && !form.user_id) { toast({ title: "Error", description: "Please select a user.", variant: "destructive" }); return; }
    setSaving(true);
    try {
      let profileImage: string | null = null;
      if (imageFile) {
        const ext = imageFile.name.split(".").pop();
        const path = `employees/${crypto.randomUUID()}.${ext}`;
        const { error: uploadErr } = await supabase.storage.from("product-images").upload(path, imageFile);
        if (!uploadErr) { const { data } = supabase.storage.from("product-images").getPublicUrl(path); profileImage = data.publicUrl; }
      }
      const payload: any = { department: form.department, designation: form.designation, salary: parseFloat(form.salary || "0"), joining_date: form.joining_date, employment_type: form.employment_type, status: form.status };
      if (profileImage) payload.profile_image = profileImage;
      if (isEdit) {
        const { error } = await supabase.from("employees").update(payload).eq("id", id);
        if (error) throw error;
        toast({ title: "Employee Updated" });
      } else {
        payload.user_id = form.user_id; payload.employee_id = "";
        const { error } = await supabase.from("employees").insert(payload);
        if (error) throw error;
        await supabase.from("user_roles").insert({ user_id: form.user_id, role: "employee" as any });
        toast({ title: "Employee Created" });
      }
      navigate("/admin/employees/list");
    } catch (err: any) { toast({ title: "Error", description: err.message, variant: "destructive" }); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>;

  return (
    <div className="max-w-2xl">
      <Button variant="ghost" size="sm" onClick={() => navigate("/admin/employees/list")} className="mb-4"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Employees</Button>
      <Card className="overflow-hidden">
        <div className="india-flag-bar" />
        <div className="p-6">
          <h2 className="font-display text-xl font-bold text-foreground mb-6">{isEdit ? `Edit Employee – ${employeeName}` : "Add New Employee"}</h2>
          <div className="space-y-5">
            {!isEdit && (<div><Label>User *</Label><Select value={form.user_id} onValueChange={(v) => setForm({ ...form, user_id: v })}><SelectTrigger><SelectValue placeholder="Select a user..." /></SelectTrigger><SelectContent>{availableUsers.map((u) => <SelectItem key={u.id} value={u.id}>{u.name || u.id.slice(0, 8)}</SelectItem>)}</SelectContent></Select></div>)}
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Department *</Label><Select value={form.department} onValueChange={(v) => setForm({ ...form, department: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{departments.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent></Select></div>
              <div><Label>Designation *</Label><Input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} placeholder="e.g. Senior Engineer" /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Salary (₹/month)</Label><Input type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} placeholder="30000" /></div>
              <div><Label>Joining Date</Label><Input type="date" value={form.joining_date} onChange={(e) => setForm({ ...form, joining_date: e.target.value })} /></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><Label>Employment Type</Label><Select value={form.employment_type} onValueChange={(v) => setForm({ ...form, employment_type: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="full-time">Full-time</SelectItem><SelectItem value="part-time">Part-time</SelectItem><SelectItem value="contract">Contract</SelectItem><SelectItem value="intern">Intern</SelectItem></SelectContent></Select></div>
              <div><Label>Status</Label><Select value={form.status} onValueChange={(v) => setForm({ ...form, status: v })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="active">Active</SelectItem><SelectItem value="on-leave">On Leave</SelectItem><SelectItem value="inactive">Inactive</SelectItem><SelectItem value="terminated">Terminated</SelectItem></SelectContent></Select></div>
            </div>
            <div><Label>Profile Image</Label><Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} /></div>
            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => navigate("/admin/employees/list")}>Cancel</Button>
              <Button onClick={handleSave} disabled={saving}>{saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : isEdit ? "Update Employee" : "Create Employee"}</Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AdminEmployeeForm;
