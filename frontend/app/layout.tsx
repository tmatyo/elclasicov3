import type { Metadata } from "next";
import Link from "next/link";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
	variable: "--font-barlow",
	subsets: ["latin", "latin-ext"],
	weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
	variable: "--font-barlow-condensed",
	subsets: ["latin", "latin-ext"],
	weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
	title: "El Clasico",
	description: "El Clasico | Štatistiky, program a zápasy medzi FC Barcelona a Real Madrid",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="sk"
			className={`${barlow.variable} ${barlowCondensed.variable} h-full w-full antialiased`}
			suppressHydrationWarning
		>
			<body className="min-h-full flex flex-col font-sans text-navy" suppressHydrationWarning>
				<main className="flex-1">{children}</main>
				<footer className="border-t border-mist text-center py-6 px-4">
					<p className="text-sm text-navy/60">
						© {new Date().getFullYear()} El Clasico. Všetky práva vyhradené.
					</p>
					<p className="mt-1 text-sm text-navy/60">
						Nepoužívame sledovacie ani reklamné cookies. Ukladáme iba technické údaje nevyhnutné pre fungovanie ankety.{" "}
						<Link href="/gdpr" className="underline hover:text-teal">
							Viac informácií
						</Link>
					</p>
				</footer>
			</body>
		</html>
	);
}
