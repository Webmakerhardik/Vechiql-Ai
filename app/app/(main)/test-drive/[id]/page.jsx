import { notFound } from "next/navigation";
import { getCarById } from "@/actions/car-listing";
import { db } from "@/lib/prisma";
import { BookingForm } from "./booking-form";

export default async function TestDrivePage({ params }) {
  const { id } = await params;
  const { success, data: car } = await getCarById(id);
  if (!success || car.status !== "AVAILABLE") notFound();

  const bookings = await db.testDriveBooking.findMany({
    where: {
      carId: id,
      status: { in: ["PENDING", "CONFIRMED"] },
      bookingDate: { gte: new Date(new Date().toISOString().slice(0, 10)) },
    },
    select: { bookingDate: true, startTime: true },
  });

  return (
    <div className="container mx-auto max-w-lg px-4">
      <h1 className="mb-6 text-3xl font-bold">Test drive the {car.year} {car.make} {car.model}</h1>
      <BookingForm
        carId={car.id}
        workingHours={car.testDriveInfo.dealership?.workingHours ?? []}
        taken={bookings.map((b) => `${b.bookingDate.toISOString().slice(0, 10)} ${b.startTime}`)}
      />
    </div>
  );
}
