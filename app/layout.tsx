import "./globals.css"
import { defaultColors } from "./classes/helper";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full w-full m-0">
      <body className={"h-full w-full m-0 bg-[" + defaultColors.backgroundColor + "]"}>
        {children}
      </body>
    </html>
  );
}
