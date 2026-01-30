
import { Youtube, Instagram } from 'lucide-react';

export function Integrations() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-bold text-primary mb-8">
          Seamlessly integrates with your favorite platforms
        </h2>
        <div className="flex justify-center items-center gap-12 text-muted-foreground">
            {/* Using Lucide icons where available, placeholders for others */}
            <div className="flex flex-col items-center gap-2">
                <div className="bg-red-50 p-4 rounded-full">
                    <Youtube className="h-10 w-10 text-red-600" />
                </div>
                <span className="font-medium">YouTube Shorts</span>
            </div>
             <div className="flex flex-col items-center gap-2">
                <div className="bg-pink-50 p-4 rounded-full">
                    <Instagram className="h-10 w-10 text-pink-600" />
                </div>
                <span className="font-medium">Instagram Reels</span>
            </div>
             <div className="flex flex-col items-center gap-2">
                 {/* Lucide doesn't have TikTok usually, so we make a simple placeholder or text */}
                <div className="bg-black/5 p-4 rounded-full">
                   <svg 
                     xmlns="http://www.w3.org/2000/svg" 
                     width="40" 
                     height="40" 
                     viewBox="0 0 24 24" 
                     fill="none" 
                     stroke="currentColor" 
                     strokeWidth="2" 
                     strokeLinecap="round" 
                     strokeLinejoin="round" 
                     className="text-black"
                    >
                        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                    </svg>
                </div>
                <span className="font-medium">TikTok</span>
            </div>
        </div>
      </div>
    </section>
  );
}
