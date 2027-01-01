import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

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
    </div>
  );
}