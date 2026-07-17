import type { Metadata } from "next";
import "./globals.css";
import "./integrations.css";
import "./quick-actions.css";

export const metadata: Metadata = { title: { default: "Adrian Private Barbering", template: "%s | Adrian" }, description: "Approval-first private barber appointment requests with Adrian in Northern New Jersey.", icons: { icon: "/favicon.svg" }, openGraph: { title: "Adrian Private Barbering", description: "Sharp work. On your time.", type: "website" } };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
