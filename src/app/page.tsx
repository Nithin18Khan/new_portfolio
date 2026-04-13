import BentoGrid from "@/components/BentoGrid";
import MobileNav from "@/components/MobileNav";

export default function Home() {
  return (
    <div className="bg-black min-h-screen relative">
      <MobileNav />
      <main className="p-4 md:p-12 max-w-[1400px] mx-auto">
        <BentoGrid />
      </main>
    </div>
  );
}