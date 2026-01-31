import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';
import SignInPage from '@/pages/SignInPage';
import SignUpPage from '@/pages/SignUpPage';
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route 
          path="/login/*" 
          element={<SignInPage />} 
        />
        <Route 
          path="/signup/*" 
          element={<SignUpPage />} 
        />
        {/* Example protected route - or protect Home if required */}
        <Route
          path="/dashboard"
          element={
            <>
              <SignedIn>
                {/* <Dashboard /> */}
              </SignedIn>
              <SignedOut>
                <RedirectToSignIn />
              </SignedOut>
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
