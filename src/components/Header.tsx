

import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/clerk-react';

const Header = () => {
  return (
    
      <header className="absolute top-0 left-0 bg-transparent backdrop-blur z-50  border-border">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* <h1 className="text-2xl font-bold font-serif text-primary mr-6">Sofy</h1> */}
        <nav className="space-x-4">
        <SignedOut>
        <SignInButton />
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
          </nav>
          </div>
          </header>
         
  )
}

export default Header