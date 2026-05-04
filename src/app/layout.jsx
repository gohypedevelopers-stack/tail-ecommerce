import "../index.css";

export const metadata = {
  title: "Yami Con | Eclair Menu",
  description: "A premium eclair menu experience with animated product cards.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
