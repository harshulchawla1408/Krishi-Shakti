import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const Checkout = () => {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [orderId, setOrderId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [address, setAddress] = useState({
    firstName: "", lastName: "", street: "", city: "", state: "", pin: "", phone: "",
  });
  const { toast } = useToast();
  const navigate = useNavigate();
  const { items, cartTotal, clearCart } = useCart();
  const { user } = useAuth();

  if (!user) {
    navigate("/auth");
    return null;
  }

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePayment = async () => {
    setSubmitting(true);
    try {
      // Create order
      const { data: order, error: orderError } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          total_amount: cartTotal,
          payment_method: paymentMethod,
          payment_status: paymentMethod === "online" ? "paid" : "pending",
          order_status: "placed",
          shipping_address: address as any,
        })
        .select("id")
        .single();

      if (orderError || !order) throw orderError || new Error("Failed to create order");

      // Create order items
      const orderItems = items.map((item) => ({
        order_id: order.id,
        product_id: item.product_id,
        quantity: item.quantity,
        price_at_order: item.product.price,
        product_name: item.product.name,
      }));

      const { error: itemsError } = await supabase.from("order_items").insert(orderItems);
      if (itemsError) throw itemsError;

      // Clear cart
      await clearCart();

      setOrderId(order.id.slice(-8).toUpperCase());
      setStep(3);
      toast({ title: "Order Placed!", description: "Your order has been confirmed." });
    } catch (err: any) {
      toast({ title: "Error", description: err.message || "Failed to place order.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 3) {
    return (
      <div className="container py-20 text-center max-w-lg mx-auto">
        <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="h-10 w-10 text-secondary" />
        </div>
        <h1 className="font-display text-3xl font-bold text-foreground mb-3">Order Confirmed!</h1>
        <p className="text-muted-foreground mb-2">Order #NFL{orderId}</p>
        <p className="text-sm text-muted-foreground mb-8">
          Payment: {paymentMethod === "cod" ? "Cash on Delivery" : "Online Payment (Demo)"}
        </p>
        <Link to="/products">
          <Button>Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  if (items.length === 0 && step < 3) {
    return (
      <div className="container py-20 text-center">
        <p className="text-muted-foreground mb-4">Your cart is empty. Add items before checkout.</p>
        <Link to="/products"><Button>Browse Products</Button></Link>
      </div>
    );
  }

  return (
    <div className="container py-10 max-w-2xl mx-auto">
      <h1 className="font-display text-3xl font-bold text-foreground mb-8">Checkout</h1>

      {/* Step indicators */}
      <div className="flex items-center gap-2 mb-8">
        {["Address", "Payment"].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step > i + 1 ? "bg-secondary text-secondary-foreground" :
              step === i + 1 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            }`}>
              {i + 1}
            </div>
            <span className="text-sm font-medium text-foreground">{label}</span>
            {i < 1 && <div className="w-12 h-0.5 bg-border" />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <Card className="p-6">
          <h2 className="font-semibold text-foreground mb-4">Shipping Address</h2>
          <form onSubmit={handleAddressSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>First Name</Label>
                <Input required placeholder="First name" value={address.firstName} onChange={(e) => setAddress({ ...address, firstName: e.target.value })} />
              </div>
              <div>
                <Label>Last Name</Label>
                <Input required placeholder="Last name" value={address.lastName} onChange={(e) => setAddress({ ...address, lastName: e.target.value })} />
              </div>
            </div>
            <div>
              <Label>Address</Label>
              <Input required placeholder="Street address" value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label>City</Label>
                <Input required placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
              </div>
              <div>
                <Label>State</Label>
                <Input required placeholder="State" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
              </div>
              <div>
                <Label>PIN Code</Label>
                <Input required placeholder="PIN" value={address.pin} onChange={(e) => setAddress({ ...address, pin: e.target.value })} />
              </div>
            </div>
            <div>
              <Label>Phone</Label>
              <Input required placeholder="+91 XXXXX XXXXX" value={address.phone} onChange={(e) => setAddress({ ...address, phone: e.target.value })} />
            </div>
            <Button type="submit" className="w-full">Continue to Payment</Button>
          </form>
        </Card>
      )}

      {step === 2 && (
        <Card className="p-6">
          <h2 className="font-semibold text-foreground mb-4">Payment Method</h2>
          <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3 mb-6">
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <RadioGroupItem value="cod" id="cod" />
              <Label htmlFor="cod" className="cursor-pointer flex-1">
                <span className="font-medium">Cash on Delivery</span>
                <span className="block text-xs text-muted-foreground">Pay when you receive your order</span>
              </Label>
            </div>
            <div className="flex items-center space-x-3 p-4 border rounded-lg">
              <RadioGroupItem value="online" id="online" />
              <Label htmlFor="online" className="cursor-pointer flex-1">
                <span className="font-medium">Online Payment (Demo)</span>
                <span className="block text-xs text-muted-foreground">Simulated payment gateway</span>
              </Label>
            </div>
          </RadioGroup>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button onClick={handlePayment} disabled={submitting} className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              {submitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Placing Order...</> : "Place Order"}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Checkout;
