import type { Metadata } from "next";
import "@generative-forms/react-form/themes/green.theme.css";
import "./globals.css";

export const metadata: Metadata = {
	title: "Next.js App",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
