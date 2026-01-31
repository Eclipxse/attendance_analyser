import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/navbar";
import { GravityBackground } from "@/components/ui/gravity-background";
import { BlobCursor } from "@/components/ui/blob-cursor";
import { MinimalClock } from "@/components/ui/minimal-clock";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Face Attendance - AI Recognition System",
    description: "Automated attendance system using real-time face recognition technology. Register students, mark attendance, and generate reports.",
    keywords: ["face recognition", "attendance", "AI", "student", "tracking"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body className={`${inter.variable} font-sans antialiased cursor-none bg-black text-white`}>
                <BlobCursor fillColor="#e85ee3" />
                <GravityBackground color="#8b5cf6" particleCount={40} />
                <MinimalClock />
                <Navbar />
                <main className="relative z-0">
                    {children}
                </main>
            </body>
        </html>
    );
}
