import { useMemo, useState } from "react";
import { PackageSearch } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { productCategories, type ProductFilterCategory } from "../../../constants/categories";
import { CategoryTabs, ProductCard, ProductSearch } from "../../../components/product";
import { addToCart } from "../../cart/cartSlice";
import { selectProducts } from "../../products/productsSlice";

export function BillingWorkspace() {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectProducts);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<ProductFilterCategory>("All");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(normalizedQuery);
      const matchesCategory =
        selectedCategory === "All" ||
        (selectedCategory === "Favorites" ? product.favorite : product.category === selectedCategory);

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-6 flex flex-col gap-5">
        <div>
          <p className="text-sm font-medium text-brand-600">Point of sale</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Create a new sale</h1>
        </div>
        <ProductSearch value={searchQuery} onChange={setSearchQuery} />
        <CategoryTabs
          categories={productCategories}
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={(selectedProduct) => dispatch(addToCart(selectedProduct))}
            />
          ))}
        </div>
      ) : (
        <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 text-center">
          <PackageSearch className="text-slate-400" size={32} aria-hidden="true" />
          <p className="mt-4 font-semibold text-slate-700">No products found</p>
          <p className="mt-1 text-sm text-slate-500">Try a different product name or category.</p>
        </div>
      )}
    </section>
  );
}
