import { House, Sparkles } from "lucide-react";

export default function LoadingScreen({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[60vh] w-full bg-slate-50/30">
      <div className="relative flex items-center justify-center">
        {/* Outer glowing rings */}
        <div className="absolute w-28 h-28 bg-indigo-400/20 rounded-full animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
        <div className="absolute w-20 h-20 bg-indigo-500/20 rounded-full animate-pulse delay-75" />
        
        {/* Center icon container */}
        <div className="relative z-10 w-16 h-16 bg-white shadow-xl shadow-indigo-500/20 rounded-2xl flex items-center justify-center border border-indigo-50/50 backdrop-blur-sm">
          <House className="w-8 h-8 text-indigo-600 animate-[bounce_2s_infinite]" />
          <Sparkles className="w-4 h-4 text-amber-400 absolute -top-1.5 -right-1.5 animate-pulse" />
        </div>
      </div>
      
      <div className="mt-8 flex flex-col items-center text-center">
        <h3 className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-1">
          NXT<span className="text-indigo-600">Stays</span>
        </h3>
        <p className="text-slate-500 mt-2 text-sm font-medium animate-pulse">{message}</p>
      </div>
    </div>
  );
}
