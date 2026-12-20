import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Software Engineer",
    "Full-Stack Developer",
    "Flutter",
    "React",
    "Next.js",
    "Node.js",
    ".NET",
    "C#",
    "Python",
    "Java",
    "Kenya",
    "Mombasa",
    "Computer Studies Teacher",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    title: `${site.name} | ${site.role}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    ...(site.logo && {
      images: [{ url: site.logo, ...site.logoSize, alt: `${site.name} logo` }],
    }),
  },
  twitter: { card: "summary" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

// Runs before paint. Follows the system colour scheme by default and applies a
// saved override ("light" | "dark") to <meta name="color-scheme"> to avoid a flash.
// CSS keys every dark style off that meta + prefers-color-scheme, so the site
// still themes correctly if JavaScript never runs.
const themeScript = `(function(){var d=document;d.documentElement.classList.add('js');try{var s=localStorage.getItem('color-scheme');if(s==='light'||s==='dark'){var m=d.querySelector('meta[name="color-scheme"]');if(!m){m=d.createElement('meta');m.name='color-scheme';d.head.appendChild(m)}m.content=s}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${grotesk.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-white font-sans text-zinc-700 antialiased dark:bg-zinc-950 dark:text-zinc-400">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
