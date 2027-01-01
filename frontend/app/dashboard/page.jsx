import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-16">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-4 text-gray-600">
          Your trips and pending payments will appear here.
        </p>
      </main>
      <Footer />
    </div>
  );
}