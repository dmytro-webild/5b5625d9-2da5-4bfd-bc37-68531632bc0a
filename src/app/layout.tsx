import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Libre_Baskerville } from "next/font/google";



export const metadata: Metadata = {
  title: 'VibeWear | Express Your Style, Dress Your Truth',
  description: 'Discover the latest Gen-Z fashion from VibeWear. Shop trendy, sustainable clothing that empowers authentic self-expression. New arrivals daily!',
  keywords: ["gen-z fashion, trendy clothes, streetwear, sustainable fashion, youth clothing, authentic style, online boutique"],
  openGraph: {
    "title": "VibeWear | Express Your Style, Dress Your Truth",
    "description": "Discover the latest Gen-Z fashion from VibeWear. Shop trendy, sustainable clothing that empowers authentic self-expression. New arrivals daily!",
    "url": "https://vibewear.com",
    "siteName": "VibeWear",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/portrait-beautiful-model-sexy-female-dressed-summer-hipster-checkered-shirt-jeans-trendy-woman-posing-near-wall-street_158538-17215.jpg",
        "alt": "Gen-Z model in VibeWear fashion"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "VibeWear | Express Your Style, Dress Your Truth",
    "description": "Discover the latest Gen-Z fashion from VibeWear. Shop trendy, sustainable clothing that empowers authentic self-expression. New arrivals daily!",
    "images": [
      "http://img.b2bpic.net/free-photo/portrait-beautiful-model-sexy-female-dressed-summer-hipster-checkered-shirt-jeans-trendy-woman-posing-near-wall-street_158538-17215.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${libreBaskerville.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
