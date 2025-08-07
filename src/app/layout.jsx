
import "./globals.css"; // Global styles
import NavBar from "./components/NavBar"; // Import your NavBar

export const metadata = {
  title: "User Management",
  description: "User Management System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <NavBar />
        {children}
      </body>
    </html>
  );
}


