import { Outfit } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SoftBackdrop from "@/components/SoftBackdrop";
import LenisScroll from "@/components/lenis";
import { Metadata } from "next";

const outfit = Outfit({
    variable: "--font-sans",
    subsets: ["latin"],
});

const title = "Forma – Digital Agency";
const description =
    "Forma helps startups and growing businesses build their brands through digital strategy, UI/UX design, and web development.";

export const metadata: Metadata = {
    title: {
        default: title,
        template: "%s | Forma",
    },
    description,
    keywords: [
        "Forma",
        "digital agency",
        "UI UX agency",
        "web development services",
        "design and development agency",
    ],
    openGraph: {
        title,
        description,
        siteName: "Forma",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>
                <SoftBackdrop />
                <LenisScroll />
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}
