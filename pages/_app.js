import { Inter } from "next/font/google";
import Head from "next/head";
import { ThemeProvider } from "next-themes";
import Layout from "../components/Layout";
import "../styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export default function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider defaultTheme="system" attribute="class" enableSystem>
      <Head>
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Layout className={inter.className}>
        <Component {...pageProps} />
      </Layout>
    </ThemeProvider>
  );
}
