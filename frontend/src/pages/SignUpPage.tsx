import { SignUp } from "@clerk/clerk-react"

export default function SignUpPage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-transparent">
      <SignUp path="/signup" routing="path" signInUrl="/signin" />
    </div>
  )
}
