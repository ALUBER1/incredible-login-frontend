import LogoutButton from "./components/atoms/logoutButton";
import "./globals.css"
import HttpProvider from "./httpProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full w-full m-0">
      <body className={"h-full w-full m-0 bg-(--background-color)"}>
        <LogoutButton />
        <HttpProvider>
          {children}
        </HttpProvider>
      </body>
    </html>
  );
}
