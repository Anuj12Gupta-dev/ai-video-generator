import { Video, CalendarCheck, CheckCircle, Layers, Zap, ShieldCheck } from 'lucide-react';

export function Features() {
  const features = [
    {
      title: 'AI Short Video Generation',
      description: 'Generate high-quality reels and shorts from simple text prompts or existing content.',
      icon: Video,
    },
    {
      title: 'Niche-Based Content',
      description: 'Our AI understands your niche and tailors content style and tone to match your audience.',
      icon: Layers,
    },
    {
      title: 'Multi-Platform Publishing',
      description: 'Connect YouTube, Instagram, and TikTok once. Publish to all platforms automatically.',
      icon: Zap,
    },
    {
      title: 'Smart Scheduling',
      description: 'Schedule posts for optimal times. Visualize your content calendar in one view.',
      icon: CalendarCheck,
    },
    {
      title: 'Approval Workflow',
      description: 'Receieve a confirmation before anything goes live. You always have the final say.',
      icon: CheckCircle,
    },
    {
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security for your accounts. No sketchy workarounds.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="features" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl mb-4">
            Everything you need to automate growth
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From generation to publishing, Looma handles the manual work so you can focus on strategy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group p-8 rounded-2xl border border-border/50 bg-card hover:border-border hover:shadow-sm transition-all duration-300"
            >
              <div className="mb-4 inline-flex items-center justify-center h-12 w-12 rounded-lg bg-secondary text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-primary mb-2 line-clamp-1">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
