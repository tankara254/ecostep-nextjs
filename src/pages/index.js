import Head from 'next/head';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import How from '@/components/How';
import Impact from '@/components/Impact';
import Join from '@/components/Join';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>EcoStep – Reduce Your Carbon Footprint | SDG 13</title>
        <meta name="description" content="Simple daily actions, smart tracking and community challenges to lower your carbon emissions." />
      </Head>

      <div className="min-h-screen flex flex-col bg-eco-cream">
        <Header />

        <main className="flex-grow pt-16">
          <Hero />
          <How />
          <Impact />
          <Join />
        </main>

        <Footer />
      </div>
    </>
  );
}