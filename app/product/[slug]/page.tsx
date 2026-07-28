import { notFound } from "next/navigation";
import ProductView from "./product-view";
import { products } from "../../products";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  return <ProductView product={product} />;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}
