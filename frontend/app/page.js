import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

const cards = [
  { title: "Pending amount", description: "Rs 62,500", image: "/file.svg" },
  { title: "Total trips", description: "3", image: "/globe.svg" },
  { title: "Payments pending", description: "2", image: "/window.svg" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <Hero
        headline="Bilty photo to trip record"
        subheadline="Upload a photo of your bilty, check the details and track payments."
        ctaText="Upload Bilty"
        ctaHref="/dashboard"
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 md:grid-cols-3">
        {cards.map((card) => (
          <Card
            key={card.title}
            {...card}
            actionText="View"
            actionHref="/dashboard"
          />
        ))}
      </section>
      <Footer />
    </div>
  );
}