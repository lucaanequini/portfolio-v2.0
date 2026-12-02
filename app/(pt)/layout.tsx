import "@/app/globals.css";
import { Toaster } from "sonner";

import { poppins } from "@/lib/fonts";
import { buildMetadata } from "@/lib/metadata";
import { StructuredData } from "@/components/structured-data";

export { viewport } from "@/lib/metadata";

export const metadata = buildMetadata('pt-br');

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${poppins.className} bg-white dark:bg-bg-gray`}>
        <StructuredData language={'pt-br'} />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
