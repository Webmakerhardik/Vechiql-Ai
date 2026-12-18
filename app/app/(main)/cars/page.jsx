import Link from "next/link";
import { getCarFilters, getCars } from "@/actions/car-listing";
import { CarCard } from "@/components/car-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const SELECT = "h-9 rounded-md border bg-white px-3 text-sm";

export default async function CarsPage({ searchParams }) {
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page, 10) || 1);
  const [filters, result] = await Promise.all([
    getCarFilters(),
    getCars({ ...params, page, limit: 6 }),
  ]);
  const { makes, bodyTypes, fuelTypes, transmissions } = filters.data;
  const { pages, total } = result.pagination;
  const pageHref = (p) => `/cars?${new URLSearchParams({ ...params, page: String(p) })}`;

  const select = (name, label, options) => (
    <select name={name} defaultValue={params[name] || ""} className={SELECT} aria-label={label}>
      <option value="">{label}</option>
      {[...new Set([...options, params[name]].filter(Boolean))].map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );

  return (
    <div className="container mx-auto px-4">
      <h1 className="mb-6 text-4xl font-bold">Browse cars</h1>
      <form key={JSON.stringify(params)} action="/cars" className="mb-6 flex flex-wrap gap-2">
        <Input name="search" placeholder="Search" defaultValue={params.search} className="w-48" />
        {select("make", "Any make", makes)}
        {select("bodyType", "Any body type", bodyTypes)}
        {select("fuelType", "Any fuel", fuelTypes)}
        {select("transmission", "Any transmission", transmissions)}
        <Input name="color" placeholder="Color" defaultValue={params.color} className="w-28" />
        <Input name="minPrice" type="number" min="0" placeholder="Min price" defaultValue={params.minPrice} className="w-28" />
        <Input name="maxPrice" type="number" min="0" placeholder="Max price" defaultValue={params.maxPrice} className="w-28" />
        <select name="sortBy" defaultValue={params.sortBy || "newest"} className={SELECT} aria-label="Sort">
          <option value="newest">Newest</option>
          <option value="priceAsc">Price: low to high</option>
          <option value="priceDesc">Price: high to low</option>
        </select>
        <Button type="submit">Apply</Button>
        <Button asChild variant="outline"><Link href="/cars">Clear</Link></Button>
      </form>

      <p className="mb-4 text-gray-600">{total} cars found</p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {result.data.map((car) => <CarCard key={car.id} car={car} />)}
      </div>

      {pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          {page > 1 && <Link href={pageHref(page - 1)} className="text-blue-600">Previous</Link>}
          <span>Page {page} of {pages}</span>
          {page < pages && <Link href={pageHref(page + 1)} className="text-blue-600">Next</Link>}
        </div>
      )}
    </div>
  );
}
