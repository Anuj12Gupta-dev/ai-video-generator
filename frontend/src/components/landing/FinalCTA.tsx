import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-24 bg-primary text-primary-foreground text-center relative overflow-hidden">
      {/* Background decoration */}
     <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl -translate-y-1/2"></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-white rounded-full blur-3xl -translate-y-1/2"></div>
     </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
          Ready to automate your video growth?
        </h2>
        <p className="text-lg text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
          Join thousands of creators who are scaling their content without the burnout.
          Start your 14-day free trial today.
        </p>
        <Button size="lg" variant="secondary" className="rounded-full px-8 h-12 text-base font-semibold">
          Get Started for Free
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
        <p className="mt-4 text-sm text-primary-foreground/60">
          No credit card required. Cancel anytime.
        </p>
      </div>
    </section>
  );
}
