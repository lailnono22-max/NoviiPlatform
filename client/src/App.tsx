import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/lib/language-context";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Profile from "@/pages/profile";
import Explore from "@/pages/explore";
import Reels from "@/pages/reels";
import Settings from "@/pages/settings";
import Messages from "@/pages/messages";
import Notifications from "@/pages/notifications";
import DevTasks from "@/pages/dev-tasks";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/profile" component={Profile}/>
      <Route path="/explore" component={Explore}/>
      <Route path="/reels" component={Reels}/>
      <Route path="/settings" component={Settings}/>
      <Route path="/messages" component={Messages}/>
      <Route path="/notifications" component={Notifications}/>
      <Route path="/tasks" component={DevTasks}/>
      
      {/* Fallbacks for un-implemented routes in mockup */}
      <Route path="/create" component={Home}/>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <LanguageProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </QueryClientProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
