import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function SignUpPage() {
  return (
    <div className="min-h-screen grid place-items-center bg-muted/30">
       <div className="w-full max-w-md p-8 bg-card rounded-xl border border-border/50 shadow-sm">
        <div className="flex flex-col space-y-2 text-center mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Create an account</h1>
          <p className="text-sm text-muted-foreground">Enter your email below to create your account</p>
        </div>
        
        {/* Placeholder Form */}
         <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">
              Email
            </label>
            <input 
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" 
              id="email" 
              placeholder="name@example.com" 
            />
          </div>
           <div className="space-y-2">
            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">
              Password
            </label>
            <input 
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50" 
              id="password" 
              type="password"
            />
          </div>
          <Button className="w-full">Sign Up with Email</Button>
        </div>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link to="/login" className="underline hover:text-primary">
            Login
          </Link>
        </div>
         <div className="mt-4 text-center">
             <Link to="/" className="text-xs text-muted-foreground hover:text-primary">
            &larr; Back to Home
          </Link>
         </div>
      </div>
    </div>
  );
}
