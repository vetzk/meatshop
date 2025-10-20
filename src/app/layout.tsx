import type { Metadata } from "next";
import {
    Fraunces,
    Geist,
    Geist_Mono,
    Inknut_Antiqua,
    Inter,
    Poppins,
    Urbanist,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

const fraunces = Fraunces({
    variable: "--font-fraunces",
    subsets: ["latin"],
});
const urbanist = Urbanist({
    variable: "--font-urbanist",
    subsets: ["latin"],
});

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
});
const poppins = Poppins({
    variable: "--font-poppins",
    subsets: ["latin"],
    weight: ["100", "400", "500", "600", "700"],
});

const inknut = Inknut_Antiqua({
    variable: "--font-inknut-antiqua",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "Toros Farm",
    description:
        "Produsen makanan halal, sehat, dan lezat dengan standar global. Mengutamakan keamanan, teknologi canggih, dan transparansi dari produksi hingga ke tangan konsumen.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${urbanist.variable} ${inter.variable} ${inknut.variable} ${poppins.variable} antialiased`}
            >
                {children}
                <Toaster richColors />
            </body>
        </html>
    );
}
