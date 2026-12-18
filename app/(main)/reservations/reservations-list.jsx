"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { cancelTestDrive } from "@/actions/test-drive";
import { TestDriveCard } from "@/components/test-drive-card";

export function ReservationsList({ bookings }) {
  const router = useRouter();
  const [cancelling, setCancelling] = useState(null);

  const cancel = async (id) => {
    setCancelling(id);
    const result = await cancelTestDrive(id);
    setCancelling(null);
    if (!result.success) return toast.error(result.error);
    toast.success(result.message);
    router.refresh();
  };

  if (!bookings.length) return <p className="text-gray-500">No reservations yet.</p>;

  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <TestDriveCard key={booking.id} booking={booking} onCancel={cancel} isCancelling={cancelling === booking.id} />
      ))}
    </div>
  );
}
