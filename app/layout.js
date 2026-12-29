
import "./globals.css";

export const metadata = {
  title: "AK GAMING",
  description: "AK GAMING - Play Online and Offline Games"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
