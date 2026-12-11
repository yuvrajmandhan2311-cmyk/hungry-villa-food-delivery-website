import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Offers } from "./components/Offers";
import { Favourites } from "./components/Favourites";
import { MenuSection } from "./components/MenuSection";
import { Footer, HowItWorks, MobileBar, Reviews, Ribbon, Visit } from "./components/Extras";
import { Toast } from "./components/Toast";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Ribbon />
        <Offers />
        <Favourites />
        <MenuSection />
        <HowItWorks />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <MobileBar />
      <Toast />
    </div>
  );
}
