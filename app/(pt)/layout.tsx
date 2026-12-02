import "@/app/globals.css";

import { display, text } from "@/lib/fonts";
import { buildMetadata } from "@/lib/metadata";
import { StructuredData } from "@/components/site/structured-data";

export { viewport } from "@/lib/metadata";

export const metadata = buildMetadata('pt');

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${text.variable}`}>
      <body>
        <StructuredData language="pt" />
        {children}
      </body>
    </html>
  );
}
