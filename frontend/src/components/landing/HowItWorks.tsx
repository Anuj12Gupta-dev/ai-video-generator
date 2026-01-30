
import { UserPlus, Settings, CheckSquare, UploadCloud } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: 'Sign Up & Configure',
      description: 'Create your account and tell Looma about your niche and preferences.',
      icon: UserPlus,
    },
    {
      id: 2,
      title: 'Generate Content',
      description: 'Using AI, Looma creates short videos tailored to your audience.',
      icon: Settings,
    },
    {
      id: 3,
      title: 'Review & Approve',
      description: 'You get a notification to review. Approve with one click or edit if needed.',
      icon: CheckSquare,
    },
    {
      id: 4,
      title: 'Auto-Publish',
      description: 'Approved videos are automatically scheduled and posted to your accounts.',
      icon: UploadCloud,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl mb-4">
            How Looma Works
          </h2>
          <p className="text-lg text-muted-foreground">
            From idea to published video in four simple steps.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-0.5 bg-border z-0" style={{ transform: 'translateY(-50%)' }}></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step) => (
              <div key={step.id} className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full bg-background border-4 border-muted flex items-center justify-center mb-6 shadow-sm">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Step {step.id}</h3>
                <h4 className="text-lg font-semibold text-foreground mb-2">{step.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed px-4">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
