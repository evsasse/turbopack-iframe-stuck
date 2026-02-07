import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Turbopack iframe dynamic import bug",
  description: "Minimal reproduction of dynamic import hang inside iframe portals with Turbopack",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
