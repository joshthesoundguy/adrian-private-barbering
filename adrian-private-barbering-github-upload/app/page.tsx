import type { Metadata } from "next";
import { BookingApp } from "./booking-app";

export const metadata: Metadata = {
  title: "Adrian | Private Barbering",
  description: "Request premium barber appointments with a clear approval-first process.",
};

export default function Home() {
  return <BookingApp />;
}
