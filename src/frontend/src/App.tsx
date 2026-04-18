import Layout from "./components/Layout";
import FooterCTA from "./pages/FooterCTA";
import Hero from "./pages/Hero";
import Philosophy from "./pages/Philosophy";
import Portfolio from "./pages/Portfolio";
import Services from "./pages/Services";

export default function App() {
  return (
    <Layout>
      <Hero />
      <Services />
      <Portfolio />
      <Philosophy />
      <FooterCTA />
    </Layout>
  );
}
