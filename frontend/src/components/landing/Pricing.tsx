import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      name: 'Creator',
      description: 'For individuals getting started.',
      price: isAnnual ? 29 : 39,
      features: ['10 AI Videos / month', 'Basic Scheduling', '1 Social Account', '720p Export'],
    },
    {
      name: 'Pro',
      description: 'For growing brands and channels.',
      price: isAnnual ? 79 : 99,
      popular: true,
      features: ['30 AI Videos / month', 'Advanced Scheduling', '3 Social Accounts', '1080p Export', 'Priority Support'],
    },
    {
      name: 'Agency',
      description: 'For teams managing multiple brands.',
      price: isAnnual ? 199 : 249,
      features: ['Unlimited AI Videos', 'White-label Reports', '10 Social Accounts', '4K Export', 'Dedicated Account Manager'],
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose the plan that fits your needs. Cancel anytime.
          </p>
          
          <div className="mt-8 flex items-center justify-center gap-4">
            <span className={cn("text-sm font-medium transition-colors", !isAnnual ? "text-primary" : "text-muted-foreground")}>Monthly</span>
            <button
               onClick={() => setIsAnnual(!isAnnual)}
               className="relative inline-flex h-6 w-11 items-center rounded-full bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="sr-only">Toggle annual billing</span>
               <motion.span
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={cn(
                  "block h-4 w-4 rounded-full bg-primary shadow-lg ring-0",
                   isAnnual ? "translate-x-6" : "translate-x-1"
                )}
              />
            </button>
            <span className={cn("text-sm font-medium transition-colors", isAnnual ? "text-primary" : "text-muted-foreground")}>
              Yearly <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full ml-1">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div 
              key={plan.name}
              className={cn(
                "rounded-2xl p-8 border flex flex-col bg-card transition-all duration-300",
                plan.popular 
                  ? "border-primary/20 shadow-lg ring-1 ring-primary/20 relative scale-105 z-10" 
                  : "border-border shadow-xs hover:border-border/80"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-lg font-bold text-primary">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
              </div>
              
              <div className="mb-6">
                <span className="text-4xl font-bold tracking-tight">${plan.price}</span>
                <span className="text-muted-foreground font-medium">/mo</span>
              </div>
              
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start text-sm text-muted-foreground">
                    <Check className="h-4 w-4 text-primary mr-2 mt-0.5 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button 
                variant={plan.popular ? "default" : "outline"}
                className={cn("w-full rounded-full", plan.popular && "shadow-md")}
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
