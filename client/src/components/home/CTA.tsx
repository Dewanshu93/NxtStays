import { Sparkles, Bot } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CTA() {
  const navigate = useNavigate();
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[3rem] p-10 md:p-20 flex flex-col items-center text-center relative overflow-hidden">
        {/* Background Decorative elements could go here */}
        
        <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-white text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4" />
          <span>Powered by AI</span>
        </div>

        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Ready to Find Your Next Stay?
        </h2>
        
        <p className="text-blue-100 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
          Chat with our AI assistant or browse verified stays. It takes less than a minute to get your first match.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <button 
            onClick={() => document.getElementById('ai-chat-btn')?.click()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-slate-50 transition-colors"
          >
            <Bot className="w-5 h-5" />
            Start with AI
          </button>
          
          <button 
            onClick={() => navigate("/explore-stays")}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-lg text-white border border-white/30 hover:bg-white/10 transition-colors"
          >
            Browse Properties
          </button>
        </div>
      </div>
    </section>
  );
}
