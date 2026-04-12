import { getSuppliers, type Supplier } from "@/lib/api";
import SuppliersClient from "@/components/SuppliersClient";

export default async function SuppliersPage({
  searchParams,
}: {
  searchParams: Promise<{ level?: string }>;
}) {
  const { level } = await searchParams;
  const suppliers: Supplier[] = await getSuppliers();
  return <SuppliersClient suppliers={suppliers} activeLevel={level || "all"} />;
}