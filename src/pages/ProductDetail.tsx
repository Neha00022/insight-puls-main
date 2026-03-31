import { useParams, Link } from "react-router-dom";
import { products } from "@/data/products";
import Navbar from "@/components/Navbar";
import { usePageTracking } from "@/hooks/usePageTracking";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === id);
  usePageTracking(id);

  if (!product) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container py-20 text-center">
          <h1 className="text-2xl">Product not found</h1>
          <Link to="/" className="mt-4 inline-block text-primary underline">
            Back to shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container py-8">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to shop
        </Link>
        <div className="grid gap-10 md:grid-cols-2 lg:gap-16">
          <div className="animate-fade-in overflow-hidden rounded-lg bg-card">
            <img
              src={product.image}
              alt={product.name}
              width={640}
              height={640}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex animate-fade-in flex-col justify-center" style={{ animationDelay: "100ms" }}>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              {product.category}
            </p>
            <h1 className="mt-2 text-3xl md:text-4xl">{product.name}</h1>
            <p className="mt-2 text-2xl font-medium text-primary">${product.price}</p>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              {product.description}
            </p>
            <Button className="mt-8 w-fit" size="lg">
              Add to Cart
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;
