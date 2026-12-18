"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { bookTestDrive } from "@/actions/test-drive";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getSlots } from "@/lib/slots";

export function BookingForm({ carId, workingHours, taken }) {
  const router = useRouter();
  const [date, setDate] = useState("");
  const [start, setStart] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  const slots = date
    ? getSlots(date, workingHours).filter((s) => !taken.includes(`${date} ${s.startTime}`))
    : [];

  const submit = async (e) => {
    e.preventDefault();
    const slot = slots.find((s) => s.startTime === start);
    if (!slot) return toast.error("Choose a date and time");

    setLoading(true);
    const result = await bookTestDrive({ carId, bookingDate: date, ...slot, notes });
    setLoading(false);

    if (!result.success) return toast.error(result.error);
    toast.success("Test drive requested");
    router.push("/reservations");
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <Label htmlFor="date">Date</Label>
        <Input id="date" type="date" required min={new Date().toISOString().slice(0, 10)} value={date}
          onChange={(e) => { setDate(e.target.value); setStart(""); }} />
      </div>
      <div>
        <Label htmlFor="time">Time</Label>
        <select id="time" required value={start} onChange={(e) => setStart(e.target.value)}
          className="h-9 w-full rounded-md border bg-white px-3 text-sm">
          <option value="">{date && !slots.length ? "No times available on this day" : "Select a time"}</option>
          {slots.map((s) => (
            <option key={s.startTime} value={s.startTime}>{s.startTime} - {s.endTime}</option>
          ))}
        </select>
      </div>
      <div>
        <Label htmlFor="notes">Notes (optional)</Label>
        <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Booking..." : "Book test drive"}
      </Button>
    </form>
  );
}
