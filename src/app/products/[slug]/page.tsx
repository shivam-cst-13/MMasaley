import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { allProducts, getProductBySlug, getRelatedProducts } from "@/data/catalog";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return allProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found | Mewa Masaley" };
  return { title: `${product.name} | Mewa Masaley`, description: product.shortDescription };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <ProductDetailClient product={product} relatedProducts={getRelatedProducts(product, 4)} />;
}
