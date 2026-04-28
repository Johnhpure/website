import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { 
  IdeasSection, 
  SystemsSection, 
  ScienceSection, 
  MacroSection, 
  ChallengeSection, 
  FoodSection, 
  GuideSection, 
  ProteinSection, 
  CourseSection 
} from "@/components/new-sections"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5e6]">
      <Navbar />
      <HeroSection />
      <IdeasSection />
      <SystemsSection />
      <ScienceSection />
      <MacroSection />
      <ChallengeSection />
      <FoodSection />
      <GuideSection />
      <ProteinSection />
      <CourseSection />
      <Footer />
    </main>
  )
}
