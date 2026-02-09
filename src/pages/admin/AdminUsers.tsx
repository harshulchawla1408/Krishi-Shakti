import { useState, useEffect } from "react";
import { Loader2, UserPlus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";

const roleBadgeColor: Record<string, string> = {
  admin: "bg-accent/10 text-accent border-accent/20",
  employee: "bg-primary/10 text-primary border-primary/20",
};

const AdminUsers = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      setLoading(true);
      const [profilesRes, rolesRes] = await Promise.all([
        supabase.from("profiles").select("id, name, phone, address, created_at").order("created_at", { ascending: false }),
        supabase.from("user_roles").select("user_id, role"),
      ]);
      const roleMap = new Map<string, string[]>();
      (rolesRes.data ?? []).forEach((r: any) => {
        const existing = roleMap.get(r.user_id) ?? [];
        existing.push(r.role);
        roleMap.set(r.user_id, existing);
      });
      setUsers((profilesRes.data ?? []).map((p: any) => ({ ...p, roles: roleMap.get(p.id) ?? [] })));
      setLoading(false);
    })();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">User Management</h2>
        <Button variant="outline" onClick={() => navigate("/admin/employees/list")}><UserPlus className="mr-2 h-4 w-4" /> Manage Employees</Button>
      </div>
      {loading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div> : (
        <Card><Table><TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Phone</TableHead><TableHead>Address</TableHead><TableHead>Joined</TableHead><TableHead>Roles</TableHead></TableRow></TableHeader><TableBody>
          {users.map((u) => (
            <TableRow key={u.id}>
              <TableCell className="font-medium">{u.name || "—"}</TableCell>
              <TableCell className="text-muted-foreground">{u.phone || "—"}</TableCell>
              <TableCell className="text-muted-foreground text-sm max-w-[200px] truncate">{u.address || "—"}</TableCell>
              <TableCell className="text-muted-foreground text-sm">{new Date(u.created_at).toLocaleDateString("en-IN")}</TableCell>
              <TableCell><div className="flex gap-1 flex-wrap">{u.roles.length === 0 && <Badge variant="outline">User</Badge>}{u.roles.map((role: string) => <Badge key={role} variant="outline" className={`capitalize ${roleBadgeColor[role] || ""}`}>{role}</Badge>)}</div></TableCell>
            </TableRow>
          ))}
          {users.length === 0 && <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground py-8">No users registered yet.</TableCell></TableRow>}
        </TableBody></Table></Card>
      )}
    </div>
  );
};

export default AdminUsers;
