import LogoutButton from "./components/molecules/logoutButton";
import "./globals.css"
import HttpProvider from "./httpProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full w-full m-0">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=add,arrow_back" />
      </head>
      <body className={"h-full w-full m-0 bg-(--background-color)"}>
        <LogoutButton />
        <HttpProvider>
          {children}
        </HttpProvider>
      </body>
    </html>
  );
}
