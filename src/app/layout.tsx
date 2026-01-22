import type { Metadata } from "next";
import { QueryProvider } from "@/providers/QueryProvider";
import "@/shared/styles/globals.scss";

export const metadata: Metadata = {
  title: "Spirit Nexus - Yokai Monitoring Dashboard",
  description:
    "Real-time monitoring dashboard for tracking and capturing yokai across Tokyo districts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
