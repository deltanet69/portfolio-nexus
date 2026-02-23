import Hero from "@/components/Hero";
import ServicesBar from "@/components/ServicesBar";
import Capabilities from "@/components/Capabilities";
import RunningText from "@/components/RunningText";
import RecentWork from "@/components/RecentWork";
import WhyChooseUsSection from "@/components/WhyChooseUs";
import NewsInsights from "@/components/NewsInsights";

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-[#0B0B0B] min-h-screen">
      <Hero />
      <ServicesBar />
      <Capabilities />
      <RunningText
        items={[
          "UI UX Design",
          "Front-End Development",
          "Digital Marketing",
          "Branding"
        ]}
      />
      <RecentWork />
      <WhyChooseUsSection />
      <RunningText
        items={[
          "Collaboration",
          "Innovation",
          "Quality",
          "Experience"
        ]}
      />
      <NewsInsights />
    </div>
  );
}

