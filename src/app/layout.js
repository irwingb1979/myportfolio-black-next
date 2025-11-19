import { Inter, Roboto_Condensed } from "next/font/google";
import "./globals.css";
import CustomCursor from "./components/CustomCursor";
import { ThemeProvider } from 'next-themes';

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

const robotoCondensed = Roboto_Condensed({
  variable: "--font-roboto-condensed",
  subsets: ["latin"],
});

export const metadata = {
  title: "My Portfolio Front-end Developer",
  description: "A portfolio showcasing my work as a front-end developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${interSans.variable} ${robotoCondensed.variable} antialiased`}
      >
        <CustomCursor />
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
