import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from "next-themes";
import Head from "next/head";
import { useEffect, useState } from "react";

import "@/styles/globals.css";

import { PreLoader } from "@/components/Loader";

export default function App({ Component, pageProps }) {
	const [loading, setLoading] = useState(true);
	useEffect(() => {
		setTimeout(() => {
			setLoading(false);
		}, 3000);
	}, []);

	useEffect(() => {
		if (loading) {
			document.body.style.overflowY = "hidden";
		} else {
			document.body.style.overflowY = "auto";
		}
	}, [loading]);

	// Archived 2024 portfolio. The current, official site is https://nikhil-rao20.github.io/.
	// This copy stays online but is hidden from search engines (noindex + canonical
	// to the current site) so it does not compete with it.
	const CURRENT_SITE = "https://nikhil-rao20.github.io/";
	const title = "Archived Portfolio (2024) | Nikhil Rao";
	const description =
		"Hello! I'm Nikhileswara Rao Sulake, a passionate AI Engineer and Researcher. Welcome to my portfolio";
	const avatar =
		"https://res.cloudinary.com/dyle3hnpw/image/upload/v1696091629/portfolio/WhatsApp_Image_2023-09-30_at_10.02.55_PM_jk44v9.jpg";
	const url = "https://nikhil-rao-sulake.netlify.app/";

	return (
		<>
			<Head>
				<title>{title}</title>
				<meta name="description" content={description} key="desc" />
				<meta name="robots" content="noindex, follow" />
				<meta
					name="viewport"
					content="width=device-width, initial-scale=1.0"
				/>
				<meta property="og:title" content={title} />
				<meta property="og:site_name" content={title}></meta>
				<meta property="og:description" content={description} />
				<meta property="og:image" content={avatar} />
				<meta property="og:image:width" content="612" />
				<meta property="og:image:height" content="612" />
				<meta property="og:url" content={url} />
				<meta property="og:type" content="website" />

				<meta property="twitter:image" content={avatar} />
				<meta property="twitter:card" content="summary_large_image" />
				<meta name="twitter:creator" content="@s_rao80798" />
				<meta property="twitter:title" content={title} />
				<meta property="twitter:description" content={description} />

				<link rel="canonical" href={CURRENT_SITE} />
				<link
					rel="apple-touch-icon"
					sizes="180x180"
					href="/assets/icons/favicon/apple-touch-icon.png"
				/>
				<link
					rel="icon"
					type="image/png"
					sizes="32x32"
					href="/assets/icons/favicon/favicon-32x32.png"
				/>
				<link
					rel="icon"
					type="image/png"
					sizes="16x16"
					href="/assets/icons/favicon/favicon-16x16.png"
				/>
				<link
					rel="manifest"
					href="/assets/icons/favicon/site.webmanifest"
				/>
			</Head>

			<ThemeProvider attribute="class" defaultTheme="dark">
				<a
					href={CURRENT_SITE}
					style={{ position: "fixed", bottom: 12, left: 12, zIndex: 60, padding: "6px 12px", borderRadius: 999, background: "rgba(17,17,17,0.85)", color: "#fff", fontSize: 12, lineHeight: "16px", textDecoration: "none", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}
				>
					Archived portfolio (2024) · Current site: nikhil-rao20.github.io
				</a>
				<Component {...pageProps} loading={loading} />
                <Analytics />
				{loading && <PreLoader />}
			</ThemeProvider>
		</>
	);
}
