
export function SocialProof() {
  const logos = [
    { name: "Company 1", className: "h-8 w-auto opacity-40 hover:opacity-100 transition-opacity" },
    { name: "Company 2", className: "h-8 w-auto opacity-40 hover:opacity-100 transition-opacity" },
    { name: "Company 3", className: "h-8 w-auto opacity-40 hover:opacity-100 transition-opacity" },
    { name: "Company 4", className: "h-8 w-auto opacity-40 hover:opacity-100 transition-opacity" },
    { name: "Company 5", className: "h-8 w-auto opacity-40 hover:opacity-100 transition-opacity" },
  ];

  return (
    <section className="py-12 border-b border-border/40 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8">
          Built for creators and growing teams
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 grayscale">
          {/* Placeholder SVGs for logos */}
          {logos.map((logo, index) => (
             <div key={index} className="flex items-center justify-center p-2" title={logo.name}>
                {/* Simple text placeholder or SVG */}
                <span className="text-xl font-bold text-muted-foreground opacity-50">LOGO {index + 1}</span>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
}
