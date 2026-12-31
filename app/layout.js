import { Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";

// This typeface was designed so that similar characters (0 and O, 1 and l)
// never look the same, which helps when you are reading file names.
const atkinson = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin"],
  adjustFontFallback: false,
});

export const metadata = {
  title: "Filebox",
  description: "Upload files and organise them into folders, right in your browser.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${atkinson.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
