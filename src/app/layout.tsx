import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";

export const metadata = {
  title: "My Website",
  description: "A simple website built with Next.js 15 and Tailwind CSS",
};

// rafce
const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white sticky top-0 z-50 shadow-md">
          <nav className="container mx-auto flex justify-between items-center py-4 px-6">
            {/* Logo */}
            <h1 className="text-2xl font-bold">MyWebsite</h1>

            {/* Links */}
            <div className="flex space-x-8">
              <Link href="/" className="hover:text-yellow-300 font-medium">
                Home
              </Link>
              <Link href="/about" className="hover:text-yellow-300 font-medium">
                About
              </Link>
              <Link
                href="/contact"
                className="hover:text-yellow-300 font-medium"
              >
                Contact
              </Link>
            </div>
          </nav>
        </header>

        {/* Page Content */}
        <main className="container mx-auto py-10 px-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-10">
          <p className="text-sm">
            © {new Date().getFullYear()} MyWebsite. All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
};

export default RootLayout;
