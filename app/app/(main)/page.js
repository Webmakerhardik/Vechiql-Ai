import Image from "next/image";
import Link from "next/link";
import { getFeaturedCars } from "@/actions/home";
import { CarCard } from "@/components/car-card";
import { HomeSearch } from "@/components/home-search";
import { bodyTypes, carMakes, faqItems } from "@/lib/data";

function Tiles({ title, items, param }) {
  return (
    <section className="container mx-auto px-4 py-10">
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/cars?${param}=${encodeURIComponent(item.name)}`}
            className="rounded-lg border bg-white p-4 text-center transition hover:shadow-md"
          >
            <div className="relative mb-2 h-20">
              <Image src={item.image} alt={item.name} fill sizes="200px" className="object-contain" />
            </div>
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default async function Home() {
  const featured = await getFeaturedCars();

  return (
    <>
      <section className="bg-gradient-to-b from-blue-50 to-white px-4 py-16 text-center">
        <h1 className="mb-4 text-4xl font-extrabold md:text-6xl">
          Find your dream car with Vehiql AI
        </h1>
        <p className="mb-8 text-lg text-gray-600">
          Search by make and model, or upload a photo of a car you like.
        </p>
        <div className="mx-auto max-w-3xl">
          <HomeSearch />
        </div>
      </section>

      <section className="container mx-auto px-4 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Featured cars</h2>
          <Link href="/cars" className="text-blue-600 hover:underline">View all</Link>
        </div>
        {featured.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((car) => <CarCard key={car.id} car={car} />)}
          </div>
        ) : (
          <p className="text-gray-500">No featured cars yet. Check back soon.</p>
        )}
      </section>

      <Tiles title="Browse by make" items={carMakes} param="make" />
      <Tiles title="Browse by body type" items={bodyTypes} param="bodyType" />

      <section className="container mx-auto max-w-3xl px-4 py-10">
        <h2 className="mb-6 text-2xl font-bold">Frequently asked questions</h2>
        {faqItems.map((faq) => (
          <details key={faq.question} className="border-b py-4">
            <summary className="cursor-pointer font-medium">{faq.question}</summary>
            <p className="mt-2 text-gray-600">{faq.answer}</p>
          </details>
        ))}
      </section>
    </>
  );
}
