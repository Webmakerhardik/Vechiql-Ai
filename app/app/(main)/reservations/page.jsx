import { getUserTestDrives } from "@/actions/test-drive";
import { ReservationsList } from "./reservations-list";

export default async function ReservationsPage() {
  const result = await getUserTestDrives();

  return (
    <div className="container mx-auto px-4">
      <h1 className="mb-6 text-4xl font-bold">My reservations</h1>
      <ReservationsList bookings={result.data ?? []} />
    </div>
  );
}
