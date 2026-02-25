import Navbar from "@/components/Navbar";
import LandingContent from "@/components/landing/LandingContent";
import CursorReveal from "@/components/landing/CursorReveal";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Navbar />
      <CursorReveal
        darkChildren={
          <div className="bg-[hsl(224,30%,6%)] text-[hsl(210,40%,98%)]" style={{ pointerEvents: "none" }}>
            <LandingContent />
          </div>
        }
      >
        <LandingContent />
      </CursorReveal>
    </div>
  );
};

export default Index;
