// // import { useState } from "react"
// // import { Switch, Route } from "wouter"
// // import { queryClient } from "./lib/queryClient"
// // import { QueryClientProvider } from "@tanstack/react-query"
// import { TooltipProvider } from "../src/components/ui/tooltip"
// import { ThemeProvider } from "../src/components/ThemeProvider"
// // import { useAuth } from "@/hooks/useAuth"
// // import { Separator } from "../src/components/ui/separator" 
// // import { MusicPlayer } from "../src/components/MusicPlayer"
// // import { ThemeToggle } from "../src/components/ThemeToggle"
// // import { Button } from "../src/components/ui/button"
// import { Home } from "../src/pages/Home"
// import { Search } from "../src/pages/Search"
// import { Library } from "../src/pages/Library"
// import { Profile } from "../src/pages/Profile"
// import { Landing } from "../src/pages/Landing"
// // import NotFound from "../src/pages/NotFound"

// function AuthenticatedRouter({ currentPage }: { currentPage: string }) {
//   switch (currentPage) {
//     case 'home':
//       return <Home />
//     case 'search':
//       return <Search />
//     case 'library':
//       return <Library />
//     case 'profile':
//       return <Profile />
//     default:
//       return <Home />
//   }
// }

// // function AuthenticatedApp() {
// //   const [currentPage, setCurrentPage] = useState('home')
// //   const { user } = useAuth()

// //   return (
// //     <div className="flex h-screen w-full bg-background text-foreground">
// //       <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      
// //       <div className="flex flex-col flex-1">
// //         <header className="flex items-center justify-between p-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
// //           <div className="flex-1" />
// //           <div className="flex items-center gap-4">
// //             <span className="text-sm text-muted-foreground">Welcome, {(user as any)?.firstName || (user as any)?.email}</span>
// //             <Button 
// //               variant="outline" 
// //               size="sm"
// //               onClick={() => window.location.href = '/api/logout'}
// //               data-testid="button-logout"
// //             >
// //               Sign Out
// //             </Button>
// //             <ThemeToggle />
// //           </div>
// //         </header>
        
// //         <main className="flex-1 overflow-auto">
// //           <AuthenticatedRouter currentPage={currentPage} />
// //         </main>
// //       </div>
      
// //       <MusicPlayer />
// //     </div>
// //   )
// // }

// function AppRouter() {
//   // const { isAuthenticated, isLoading } = useAuth()

//   // if (isLoading) {
//   //   return (
//   //     <div className="min-h-screen bg-background flex items-center justify-center">
//   //       <div className="text-center space-y-4">
//   //         <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
//   //         <p className="text-muted-foreground">Loading...</p>
//   //       </div>
//   //     </div>
//   //   )
//   // }

//   return  <Landing />
// }

// function App() {
//   return (
//     // <QueryClientProvider client={queryClient}>
//       <ThemeProvider defaultTheme="dark">
//         <TooltipProvider>
//           <AppRouter />
       
//         </TooltipProvider>
//       </ThemeProvider>
//     // </QueryClientProvider>
//   )
// }

// export default App


import { Home } from "../src/pages/Home";
import { Search } from "../src/pages/Search";
import { Library } from "../src/pages/Library";
import { Profile } from "../src/pages/Profile";
import { Landing } from "../src/pages/Landing";
import { useUser, SignedIn, SignedOut } from "@clerk/clerk-react";
import { useState } from "react";
import { ThemeProvider } from "../src/components/ThemeProvider";
import { TooltipProvider } from "../src/components/ui/tooltip";
import { Sidebar } from "../src/components/SideBar";

import { ThemeToggle } from "../src/components/ThemeToggle";
import { MusicPlayer } from "../src/components/MusicPlayer";
import  Header  from "../src/components/Header";

function AuthenticatedRouter({ currentPage }: { currentPage: string }) {
  switch (currentPage) {
    case "home":
      return <Home />;
    case "search":
      return <Search />;
    case "library":
      return <Library />;
    case "profile":
      return <Profile />;
    default:
      return <Home />;
  }
}

function AuthenticatedApp() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const { user } = useUser();

  return (
    
  <div className="flex h-screen w-full bg-background text-foreground">
    
    
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
   
  
      <div className="flex flex-col flex-1">
         
        <header className="flex items-center justify-between p-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex-1" />
          <Header />
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              Welcome, {user?.firstName}
            </span>
             
            <ThemeToggle />
           
          </div>
            
          
        </header>
        

        <main className="flex-1 overflow-auto">
          
          <AuthenticatedRouter currentPage={currentPage} />
        </main>
      </div>

      <MusicPlayer />
    </div>
  );
}

function AppRouter() {
  return (
    <>
      <SignedIn>
        <AuthenticatedApp />
      </SignedIn>
      <SignedOut>
        <Landing />
      </SignedOut>
    </>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <TooltipProvider>
        <AppRouter />
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;