import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCarById } from "@/actions/car-listing";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/helpers";

export default async function CarPage({ params }) {
  const { id } = await params;
  const { success, data: car } = await getCarById(id);
  if (!success) notFound();

  const { userTestDrive, dealership } = car.testDriveInfo;
  const specs = [
    ["Year", car.year],
    ["Mileage", `${car.mileage.toLocaleString()} miles`],
    ["Body type", car.bodyType],
    ["Fuel", car.fuelType],
    ["Transmission", car.transmission],
    ["Color", car.color],
    ["Seats", car.seats ?? "Not listed"],
  ];
  const booked = userTestDrive && ["PENDING", "CONFIRMED"].includes(userTestDrive.status);

  return (
    <div className="container mx-auto grid gap-8 px-4 lg:grid-cols-2">
      <div className="space-y-4">
        {car.images.map((src, i) => (
          <div key={src} className="relative aspect-video overflow-hidden rounded-lg">
            <Image src={src} alt={`${car.make} ${car.model} photo ${i + 1}`} fill priority={i === 0} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        ))}
      </div>
      <div>
        <h1 className="text-3xl font-bold">{car.year} {car.make} {car.model}</h1>
        <p className="my-3 text-3xl font-bold text-blue-600">{formatCurrency(car.price)}</p>
        <p className="mb-6 text-gray-700">{car.description}</p>
        <dl className="mb-6 grid grid-cols-2 gap-3">
          {specs.map(([label, value]) => (
            <div key={label} className="rounded-lg bg-gray-50 p-3">
              <dt className="text-sm text-gray-500">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        {booked ? (
          <Button asChild variant="outline"><Link href="/reservations">Test drive booked. View reservations</Link></Button>
        ) : car.status === "AVAILABLE" ? (
          <Button asChild size="lg"><Link href={`/test-drive/${car.id}`}>Book a test drive</Link></Button>
        ) : (
          <p className="font-medium text-gray-500">This car is not currently available.</p>
        )}
        {dealership && (
          <div className="mt-8 border-t pt-4 text-sm text-gray-600">
            <p className="font-medium text-gray-900">{dealership.name}</p>
            <p>{dealership.address}</p>
            <p>{dealership.phone} · {dealership.email}</p>
          </div>
        )}
      </div>
    </div>
  );
}
