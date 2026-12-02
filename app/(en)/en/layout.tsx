import "@/app/globals.css";
import { Toaster } from "sonner";

import { poppins } from "@/lib/fonts";
import { buildMetadata } from "@/lib/metadata";
import { StructuredData } from "@/components/structured-data";

export { viewport } from "@/lib/metadata";

export const metadata = buildMetadata('en');

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} bg-white dark:bg-bg-gray`}>
        <StructuredData language={'en'} />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
