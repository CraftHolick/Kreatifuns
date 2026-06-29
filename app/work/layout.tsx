import { NavbarWork } from "@/components/ui/navbar-work";
import { CinematicFooter } from "@/components/ui/motion-footer";

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-gray-900 selection:bg-blue-600 selection:text-white flex flex-col">
      <NavbarWork />
      <main className="flex-grow pt-24 md:pt-32">
        {children}
      </main>
      <CinematicFooter hidePortfolioButton={true} />
    </div>
  );
}
