import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";


import 'swiper/css';
import 'swiper/css/scrollbar';
import 'swiper/css/pagination';


import { ThemeProvider } from "./components/ThemeProvider";
import Navbar from "./components/navbar";
import Header from "./components/header";
const urbanist = Urbanist({ 
  subsets: ["latin"],
  display: 'swap', 
});

export const metadata: Metadata = {
  title: "DarielDev Landing Page",
  description: "Landing page made by DarielDev",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                const appliedTheme = theme === 'system' || !theme ? systemTheme : theme;
                document.documentElement.classList.add(appliedTheme);
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={urbanist.className}>
        <ThemeProvider>
          <Navbar />
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
