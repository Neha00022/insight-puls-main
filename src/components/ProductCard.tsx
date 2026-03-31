import { Link } from "react-router-dom";
import type { Product } from "@/data/products";

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group block animate-fade-in"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="overflow-hidden rounded-lg bg-card">
        <div className="aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading={index < 2 ? undefined : "lazy"}
            width={640}
            height={640}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">
          {product.category}
        </p>
        <h3 className="font-display text-lg">{product.name}</h3>
        <p className="text-sm font-medium text-primary">${product.price}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
