import "@/app/globals.css";

import { display, text } from "@/lib/fonts";
import { buildMetadata } from "@/lib/metadata";
import { StructuredData } from "@/components/site/structured-data";

export { viewport } from "@/lib/metadata";

export const metadata = buildMetadata('en');

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <StructuredData language="en" />
        {children}
      </body>
    </html>
  );
}
