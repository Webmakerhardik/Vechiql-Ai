import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

export const metadata = {
  title: "Vehiql",
  description: "Find your dream car with AI-powered search",
};

// Every page reads live data or the signed-in user.
export const dynamic = "force-dynamic";

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="antialiased">
          {children}
          <Toaster richColors theme="light" />
        </body>
      </html>
    </ClerkProvider>
  );
}
