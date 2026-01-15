import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Suspense, lazy } from "react";
import { Loader2 } from "lucide-react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ChatProvider } from "./contexts/ChatContext";
import CookieConsent from "./components/CookieConsent";
import PageTracker from "./components/PageTracker";
import AIDisclaimerModal from "./components/AIDisclaimerModal";
import AgeGate from "./components/AgeGate";
import ExternalLinkWarning from "./components/ExternalLinkWarning";
import OnboardingTour from "./components/OnboardingTour";
import AnnouncementBar from "./components/AnnouncementBar";
import "./lib/i18n";

// Lazy load pages for performance optimization
const Index = lazy(() => import("./pages/Index"));
const Login = lazy(() => import("./pages/Login"));
const Chat = lazy(() => import("./pages/Chat"));
const Settings = lazy(() => import("./pages/Settings"));
const About = lazy(() => import("./pages/About"));
const Admin = lazy(() => import("./pages/Admin"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const Licenses = lazy(() => import("./pages/Licenses"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Roadmap = lazy(() => import("./pages/Roadmap"));
const Status = lazy(() => import("./pages/Status"));
const Developer = lazy(() => import("./pages/Developer"));
const Install = lazy(() => import("./pages/Install"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const Loading = () => (
  <div className="flex h-[calc(100vh-4rem)] w-full items-center justify-center bg-background">
    <Loader2 className="h-8 w-8 animate-spin text-primary" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <ChatProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <AgeGate />
            <AIDisclaimerModal />
            <CookieConsent />
            <OnboardingTour />
            <ExternalLinkWarning>
              <AnnouncementBar />
              <BrowserRouter>
                <PageTracker />
                <Suspense fallback={<Loading />}>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/chat" element={<Chat />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/privacy" element={<Privacy />} />
                    <Route path="/terms" element={<Terms />} />
                    <Route path="/licenses" element={<Licenses />} />
                    <Route path="/faq" element={<FAQ />} />
                    <Route path="/roadmap" element={<Roadmap />} />
                    <Route path="/status" element={<Status />} />
                    <Route path="/developer" element={<Developer />} />
                    <Route path="/install" element={<Install />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </BrowserRouter>
            </ExternalLinkWarning>
          </TooltipProvider>
        </ChatProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
