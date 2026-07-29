import { notFound } from "next/navigation";
import ProductView from "./product-view";
import { products } from "../../products";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return <ProductView product={product} />;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Product Not Found | Pro Perfume" };
  return {
    title: `${product.name} (${product.brand}) | Pro Perfume`,
    description: product.subtitle,
  };
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}
