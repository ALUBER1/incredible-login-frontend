import "./globals.css"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full w-full m-0">
      <body className={"h-full w-full m-0 bg-(--background-color)"}>
        {children}
      </body>
    </html>
  );
}
