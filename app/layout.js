import "./globals.css";
import { Inter, DM_Serif_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const heading = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
});

export const metadata = {
  title: "Dr. Maya Reynolds",
  description: "Therapy Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${heading.variable} font-body bg-light text-dark`}
      >
        {children}
      </body>
    </html>
  );
}
