import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Login() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-4 py-16">
        <h1 className="text-3xl font-bold">Login</h1>
        <p className="mt-4 text-gray-600">
          Email sign in will be added here.
        </p>
      </main>
      <Footer />
    </div>
  );
}