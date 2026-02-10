import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Package, Clock, MapPin, User } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface Order {
  id: string;
  total_amount: number;
  payment_method: string;
  order_status: string;
  created_at: string;
}

interface Profile {
  name: string | null;
  phone: string | null;
  address: string | null;
}

const statusColors: Record<string, string> = {
  placed: "bg-accent/10 text-accent",
  shipped: "bg-primary/10 text-primary",
  delivered: "bg-secondary/10 text-secondary",
};

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [profile, setProfile] = useState<Profile>({ name: "", phone: "", address: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      const [ordersRes, profileRes] = await Promise.all([
        supabase.from("orders").select("id, total_amount, payment_method, order_status, created_at").eq("user_id", user.id).order("created_at", { ascending: false }),
        supabase.from("profiles").select("name, phone, address").eq("id", user.id).maybeSingle(),
      ]);

      if (ordersRes.data) setOrders(ordersRes.data as Order[]);
      if (profileRes.data) setProfile(profileRes.data as Profile);
    };

    fetchData();
  }, [user]);

  const saveProfile = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").update(profile).eq("id", user.id);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Profile Updated", description: "Your profile has been saved." });
    }
    setSaving(false);
  };

  const [isEmployee, setIsEmployee] = useState(false);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data: emp } = await supabase.from("employees").select("user_id").eq("user_id", user.id).maybeSingle();
      setIsEmployee(!!emp && emp.user_id === user.id);
    })();
  }, [user]);

  if (authLoading || !user) return null;

  return (
    <div className="container py-10">
      <h1 className="font-display text-3xl font-bold text-foreground mb-8">My Dashboard</h1>

      {isEmployee && (
        <div className="mb-6">
          <Button variant="outline" onClick={() => navigate("/employee-dashboard")}>Go to Employee Dashboard</Button>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile */}
        <Card className="p-6">
          <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <User className="h-5 w-5" /> Profile
          </h2>
          <div className="space-y-4">
            <div>
              <Label>Email</Label>
              <Input value={user.email ?? ""} disabled className="bg-muted" />
            </div>
            <div>
              <Label>Name</Label>
              <Input value={profile.name ?? ""} onChange={(e) => setProfile({ ...profile, name: e.target.value })} placeholder="Your name" />
            </div>
            <div>
              <Label>Phone</Label>
              <Input value={profile.phone ?? ""} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" />
            </div>
            <div>
              <Label>Address</Label>
              <Input value={profile.address ?? ""} onChange={(e) => setProfile({ ...profile, address: e.target.value })} placeholder="Your address" />
            </div>
            <Button onClick={saveProfile} disabled={saving} className="w-full">
              {saving ? "Saving..." : "Save Profile"}
            </Button>
          </div>
        </Card>

        {/* Orders */}
        <div className="lg:col-span-2">
          <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Package className="h-5 w-5" /> Order History
          </h2>
          {orders.length === 0 ? (
            <Card className="p-8 text-center">
              <Package className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">No orders yet.</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <Card key={order.id} className="p-4">
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <p className="font-medium text-foreground">
                        Order #{order.id.slice(-8).toUpperCase()}
                      </p>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(order.created_at).toLocaleDateString("en-IN")}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {order.payment_method === "cod" ? "Cash on Delivery" : "Online"}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">₹{order.total_amount}</p>
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColors[order.order_status] || "bg-muted text-muted-foreground"}`}>
                        {order.order_status}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
