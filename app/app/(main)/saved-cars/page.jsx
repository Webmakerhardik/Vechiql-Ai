import { getSavedCars } from "@/actions/car-listing";
import { CarCard } from "@/components/car-card";

export default async function SavedCarsPage() {
  const result = await getSavedCars();
  const cars = result.data ?? [];

  return (
    <div className="container mx-auto px-4">
      <h1 className="mb-6 text-4xl font-bold">Saved cars</h1>
      {cars.length ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => <CarCard key={car.id} car={{ ...car, wishlisted: true }} />)}
        </div>
      ) : (
        <p className="text-gray-500">You haven&apos;t saved any cars yet.</p>
      )}
    </div>
  );
}
