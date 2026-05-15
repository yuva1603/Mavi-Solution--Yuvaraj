import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Monitronix — Engineered for Reliability | Mavi Solution",
  description:
    "Maxi Vision bridges the gap between shipping code and staying online. SRE-as-a-Service, DevOps automation, and cloud-native reliability engineering for modern enterprises.",
  keywords:
    "SRE, Site Reliability Engineering, DevOps, CloudOps, Monitoring, Observability, Grafana, Prometheus, Incident Management",
  openGraph: {
    title: "Monitronix — Engineered for Reliability",
    description:
      "Engineering high-performance, ultra-reliable infrastructure for modern enterprises.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <Providers>
          <div className="grid-bg" aria-hidden="true" />
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "var(--bg2)",
                color: "var(--text)",
                border: "1px solid var(--border)",
                fontFamily: "var(--font-b)",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
