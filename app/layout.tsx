import { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Tolti Labs Space - Your Virtual Workplace",
  description: "A Kumospace-like virtual office with spatial audio/video, wellness rooms, gaming center, time-tracked working center, and seminar hosting.",
  keywords: ["virtual office", "remote work", "wellness", "gaming", "seminars", "time tracking"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-space-900 text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
