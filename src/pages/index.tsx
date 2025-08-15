import Head from "next/head";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Collaboration from "../components/Collaboration";
import Stats from "../components/Stats";
import Portfolio from "../components/Portfolio";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Head>
        <title>Kaizen Digital - Web Development & Design Agency</title>
        <meta
          name="description"
          content="Crafting Digital Excellence with Creative Ingenuity. We provide Web Development, Apps Development, UI/UX Design, and Graphic Design services."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="min-h-screen bg-white">
        <Header />
        <Hero />
        <Services />
        <Collaboration />
        <Stats />
        <Portfolio />
        <FAQ />
        <Footer />
      </main>
    </>
  );
}
