import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Christopher Gil Icaza | GPU Infrastructure & Systems Engineer",
    template: "%s | Christopher Gil Icaza",
  },
  description:
    "Christopher Gil Icaza builds GPU inference systems at Cerio and at home. His projects include a four-GPU Qwen server, KVWatch for vLLM, and a Raspberry Pi NAS.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="min-h-screen">
        {children}
        {/* Cloudflare Web Analytics */}
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "b9bad807f30a4366823cb43424901db9"}'
        />
      </body>
    </html>
  );
}