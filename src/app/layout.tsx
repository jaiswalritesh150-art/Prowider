
import "./globals.css";
import { ThemeProvider } from "@/components/theme-prowider";

export const metadata = {
  title: "Prowider",
  description: "Smart lead generation and provider distribution platform.",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
