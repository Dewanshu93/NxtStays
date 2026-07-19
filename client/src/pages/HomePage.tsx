import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { KineticText } from "@/components/ui/kinetic-text";
import { LightRays } from "@/components/ui/light-rays";
import { MorphingText } from "@/components/ui/morphing-text";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity";
import Text3DFlip from "@/components/ui/text-3d-flip";
import { TextAnimate } from "@/components/ui/text-animate";
import { cn } from "@/lib/utils";
import Apartment from "@/assets/Apartment.png"
import { ArrowRightIcon, Brain, CheckCircle, CheckCircle2, CloudCheck, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { PulsatingButton } from "@/components/ui/pulsating-button";
import FloatingChatButton from "@/components/FloatingChatButton";
import { useNavigate } from "react-router-dom";
import HowItWorks from "@/components/home/HowItWorks";
import Categories from "@/components/home/Categories";
import Features from "@/components/home/Features";
import CTA from "@/components/home/CTA";

export default function HomePage(){
  const navigate=useNavigate()
    return (
        <ScrollArea className="relative h-[90vh] overflow-hidden" >
            <div className="flex flex-col md:flex-row w-full items-center justify-between gap-6 p-6 rounded-2xl">
            <div className="flex flex-col items-start justify-start mt-6 gap-4 ">
            <div className="z-10 flex items-center justify-center">
      <div
        className={cn(
          "group rounded-full border border-black/5 bg-neutral-100 text-base text-white transition-all ease-in hover:cursor-pointer hover:bg-neutral-200 dark:border-white/5 dark:bg-neutral-900 dark:hover:bg-neutral-800"
        )}
      >
        <AnimatedShinyText className="inline-flex items-center justify-center px-4 py-1 transition ease-out hover:text-neutral-600 hover:duration-300 hover:dark:text-neutral-400">
          <span>✨ AI-Powered Accommodation Discovery</span>
          <ArrowRightIcon className="ml-1 size-3 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
        </AnimatedShinyText>
      </div>
    </div>
               
                 
    
  <Text3DFlip
      className="bg-background text-4xl font-bold md:text-7xl"
      textClassName="bg-background text-foreground"
      flipTextClassName="bg-background text-foreground"
      rotateDirection="top"
      staggerDuration={1}
      staggerFrom="center"
    >
      Find Your Perfect Stay with <span className="text-blue-600 mt-0 animate-bounce">
    AI
  </span>
    </Text3DFlip>
        <KineticText className="text-start text-lg font-medium md:text-xl text-gray-600" text="Skip brokers, avoid scams, and discover verified PGs and apartments through intelligent AI recommendations tailored to your needs." />
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <InteractiveHoverButton onClick={() => document.getElementById('ai-chat-btn')?.click()}>Try AI Assistant</InteractiveHoverButton>
            <PulsatingButton variant="ripple" duration="1.5s" distance="8px" onClick={()=>navigate("/explore-stays")}>Explore Stays</PulsatingButton>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 justify-between w-full">
            <div className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-indigo-500" />
                <Brain className="size-4 text-indigo-500" />
                <TextAnimate animation="slideLeft" by="character">
      AI Powered
    </TextAnimate>
            </div>
            <div className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-indigo-500" />
                <ShieldCheck className="size-4 text-indigo-500" />
                <TextAnimate animation="slideLeft" by="character">
      Verified Listings
    </TextAnimate>
            </div>
            <div className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-indigo-500" />
                <CloudCheck className="size-4 text-indigo-500" />
                <TextAnimate animation="slideLeft" by="character">
      No Brokers
    </TextAnimate>
            </div>
        </div>
            </div>
            <div className="w-full">
                <motion.img
  src={Apartment}
  alt="Apartment"
  className="w-full h-full object-cover"
  animate={{
    y: [0, -15, 0],
    rotate: [0, 1, 0, -1, 0],
  }}
  transition={{
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut",
  }}
/>
            </div>
            <LightRays color="rgba(160, 210, 255)" blur={10} length="70vh" speed={14} count={7}/>
        </div>

        <div className="flex flex-col gap-10 pb-20 pt-10">
            <HowItWorks />
            <Categories />
            <Features />
            <CTA />
        </div>

        <FloatingChatButton />
        
        <ProgressiveBlur position="bottom" height="40%" />
        </ScrollArea>
    )
}


{/* <ScrollVelocityContainer className="text-4xl font-bold md:text-7xl ">
  <ScrollVelocityRow baseVelocity={20} direction={1}>
    Find Your Perfect Stay
with AI .
  </ScrollVelocityRow>
  <ScrollVelocityRow baseVelocity={20} direction={-1}>
    Find Your Perfect Stay
with AI .
  </ScrollVelocityRow>
</ScrollVelocityContainer> */}
 {/* <MorphingText className="text-start" texts={["Find", "Your Perfect Stay", "with AI"]} /> */}