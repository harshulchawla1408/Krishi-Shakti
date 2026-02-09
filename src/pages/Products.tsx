import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ScrollAnimate from "@/components/ScrollAnimate";
import { useProducts } from "@/hooks/useProducts";
import { categories } from "@/data/products";

const Products = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { data: products, isLoading } = useProducts();

  const filtered = (products ?? []).filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.description ?? "").toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div>
      <section className="py-12 bg-muted/50">
        <div className="container">
          <h1 className="font-display text-4xl font-bold text-foreground mb-2">Our Products</h1>
          <p className="text-muted-foreground">Premium fertilizers for every crop and soil type.</p>
        </div>
      </section>

      <section className="py-10">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Filters */}
            <aside className="md:w-64 shrink-0 space-y-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search fertilizers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Category</h3>
                <div className="flex flex-wrap md:flex-col gap-2">
                  {categories.map((c) => (
                    <Button
                      key={c}
                      variant={selectedCategory === c ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(c)}
                      className="justify-start"
                    >
                      {c}
                    </Button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Grid */}
            <div className="flex-1">
              {isLoading ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : filtered.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground">No products found.</div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filtered.map((p, i) => (
                    <ScrollAnimate key={p.id} delay={i * 60}>
                      <Link to={`/products/${p.id}`}>
                        <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full">
                          <div className="aspect-square overflow-hidden bg-muted">
                            <img
                              src={p.image_url || "/placeholder.svg"}
                              alt={p.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                          <CardContent className="p-4">
                            <span className="text-xs font-medium text-accent">{p.category}</span>
                            <h3 className="font-semibold text-foreground mt-1">{p.name}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{p.description}</p>
                            <div className="flex items-center justify-between mt-3">
                              <p className="text-lg font-bold text-primary">₹{p.price}</p>
                              <span className={`text-xs px-2 py-0.5 rounded-full ${p.stock > 0 ? "bg-secondary/10 text-secondary" : "bg-destructive/10 text-destructive"}`}>
                                {p.stock > 0 ? "In Stock" : "Out of Stock"}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </ScrollAnimate>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
