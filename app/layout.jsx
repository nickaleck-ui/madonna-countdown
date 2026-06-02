import { DM_Mono, Playfair_Display } from "next/font/google";

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const metadata = {
  title: "Madonna — Confessions on a Dance Floor II",
  description:
    "The ultimate fan countdown to Madonna's Confessions on a Dance Floor II. July 3, 2025.",
  openGraph: {
    title: "Madonna — Confessions on a Dance Floor II",
    description: "The ultimate fan countdown. Are you ready?",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmMono.variable} ${playfair.variable}`}>
      <body style={{ margin: 0, background: "#0d0015" }}>{children}</body>
    </html>
  );
}
