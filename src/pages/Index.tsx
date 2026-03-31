import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Navbar from "@/components/Navbar";
import { usePageTracking } from "@/hooks/usePageTracking";

const Index = () => {
  usePageTracking();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="container py-12">
        <div className="mb-10 max-w-lg">
          <h1 className="text-4xl leading-tight md:text-5xl">Curated Essentials</h1>
          <p className="mt-3 text-muted-foreground">
            Thoughtfully crafted objects for intentional living.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Index;
