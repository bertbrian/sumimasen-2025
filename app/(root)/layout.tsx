import { Montserrat, Geist } from "next/font/google";
import "../globals.css";
import WhatsAppSide from "@/app/components/ui/WhatsappSide";
import Footer from "../components/shared/footer";
import Header from "../components/shared/header";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

// Legacy Tailwind shell for the account pages (login, account, error, unauthorized).
export default function LegacyLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={cn(
        "grid min-h-screen grid-rows-[auto_1fr_auto] overflow-x-hidden font-sans antialiased",
        montserrat.variable,
        geist.variable,
      )}
    >
      <Header />
      <main>{children}</main>
      <Footer />
      <WhatsAppSide />
    </div>
  );
}
