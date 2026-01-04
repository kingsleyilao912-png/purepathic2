import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ArrowLeft, Heart, ShieldCheck } from "lucide-react";

// The quotes are now "put in once" directly here to fix your error
const inspirationalQuotes = [
  {
    text: "No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear.",
    reference: "1 Corinthians 10:13"
  },
  {
    text: "Submit yourselves, then, to God. Resist the devil, and he will flee from you.",
    reference: "James 4:7"
  },
  {
    text: "Watch and pray so that you will not fall into temptation. The spirit is willing, but the flesh is weak.",
    reference: "Matthew 26:41"
  },
  {
    text: "I can do all this through him who gives me strength.",
    reference: "Philippians 4:13"
  },
  {
    text: "The first and greatest victory is to conquer yourself.",
    reference: "Plato"
  }
];

interface SafeHavenProps {
  onBack: () => void;
  onQuestStart: () => void;
}

export function SafeHaven({ onBack, onQuestStart }: SafeHavenProps) {
  const [quote, setQuote] = useState({ text: "", reference: "" });

  useEffect(() => {
    // Select a random quote when the user is redirected here
    const randomQuote = inspirationalQuotes[Math.floor(Math.random() * inspirationalQuotes.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-b from-blue-50 to-white">
      <Card className="w-full max-w-md text-center shadow-2xl border-t-8 border-t-blue-600">
        <CardHeader>
          <div className="flex justify-center mb-2">
            <ShieldCheck className="w-12 h-12 text-blue-600" />
          </div>
          <CardTitle className="text-3xl font-extrabold text-blue-900 tracking-tight">
            Safe Haven
          </CardTitle>
          <p className="text-blue-500 font-medium">You are safe here. Stay strong.</p>
        </CardHeader>

        <CardContent className="space-y-8">
          <div className="py-6 px-4 bg-blue-50 rounded-xl italic text-lg text-slate-800 border-l-4 border-blue-300">
            "{quote.text}"
            <p className="mt-4 font-bold text-blue-700">— {quote.reference}</p>
          </div>
          
          <div className="space-y-4">
            <p className="text-sm text-slate-600 leading-relaxed">
              This redirection is part of your journey. Completing a task now will strengthen your self-control and help you level up.
            </p>
            
            <Button 
              onClick={onQuestStart}
              className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700 shadow-lg transform transition hover:scale-105"
            >
              Complete Daily Task (+50 XP)
            </Button>
            
            <Button 
              variant="ghost" 
              onClick={onBack}
              className="text-slate-400 hover:text-blue-600"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Return to Dashboard
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}