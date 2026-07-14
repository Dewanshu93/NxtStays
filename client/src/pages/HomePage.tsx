import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { KineticText } from "@/components/ui/kinetic-text";
import { LightRays } from "@/components/ui/light-rays";
import { MorphingText } from "@/components/ui/morphing-text";
import { ProgressiveBlur } from "@/components/ui/progressive-blur";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity";
import Text3DFlip from "@/components/ui/text-3d-flip";
import { TextAnimate } from "@/components/ui/text-animate";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "lucide-react";

export default function HomePage(){
    return (
        <ScrollArea className="relative h-[90vh] overflow-hidden" >
            <div className="flex  w-full items-center justify-between gap-6 p-6 rounded-2xl">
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
        <div className="flex items-center gap-4">

        </div>
            </div>
            <div className="w-full">

            </div>
            <LightRays color="rgba(160, 210, 255, 0.7)" blur={100} speed={0.2} />
        </div>
        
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