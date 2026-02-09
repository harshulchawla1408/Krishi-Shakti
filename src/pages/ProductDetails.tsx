import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { useProduct } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { data: product, isLoading } = useProduct(id);
  const { addToCart } = useCart();
  const { user } = useAuth();

  if (isLoading) {
    return (
      <div className="container py-20 flex justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <Link to="/products"><Button variant="outline"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Products</Button></Link>
      </div>
    );
  }

  const handleAddToCart = async () => {
    if (!user) {
      toast({ title: "Login Required", description: "Please sign in to add items to your cart.", variant: "destructive" });
      navigate("/auth");
      return;
    }
    const success = await addToCart(product.id);
    if (success) {
      toast({ title: "Added to Cart", description: `${product.name} has been added to your cart.` });
    }
  };

  const nutrients = product.nutrients as Record<string, string> | null;

  return (
    <div className="container py-10">
      <Link to="/products" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="mr-1 h-4 w-4" /> Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="rounded-xl overflow-hidden bg-muted aspect-square">
          <img src={product.image_url || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent mb-3">
            {product.category}
          </span>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">{product.name}</h1>
          <p className="text-muted-foreground leading-relaxed mb-6">{product.description}</p>

          <p className="text-3xl font-bold text-primary mb-6">₹{product.price}</p>

          <Button size="lg" onClick={handleAddToCart} className="bg-primary hover:bg-primary/90 mb-8">
            <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
          </Button>

          {/* Nutrient Composition */}
          {nutrients && Object.keys(nutrients).length > 0 && (
            <Card className="p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-3">Nutrient Composition</h3>
              <Table>
                <TableBody>
                  {Object.entries(nutrients).map(([name, value]) => (
                    <TableRow key={name}>
                      <TableCell className="font-medium">{name}</TableCell>
                      <TableCell>{value}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}

          {product.recommended_crops && product.recommended_crops.length > 0 && (
            <Card className="p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-2">Recommended For</h3>
              <div className="flex flex-wrap gap-2">
                {product.recommended_crops.map((c) => (
                  <span key={c} className="px-3 py-1 rounded-full text-xs bg-secondary/10 text-secondary font-medium">{c}</span>
                ))}
              </div>
            </Card>
          )}

          {product.usage_guide && (
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-2">Usage Guide</h3>
              <p className="text-sm text-muted-foreground">{product.usage_guide}</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
