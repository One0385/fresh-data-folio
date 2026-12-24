import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { useAnalytics } from "@/hooks/useAnalytics";
import Index from "./pages/Index";
import ProjectsPage from "./pages/ProjectsPage";
import TrainingPage from "./pages/TrainingPage";
import ExperiencePage from "./pages/ExperiencePage";
import LinksPage from "./pages/LinksPage";
import AmaAdminPage from "./pages/AmaAdminPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ROUTE_TITLES: Record<string, string> = {
  "/": "Lokman Hakim (Loki) - Cloud Engineer | AIOps & GenAI Portfolio",
  "/projects": "Projects & Case Studies | Lokman Hakim",
  "/experience": "Experience & Education | Lokman Hakim",
  "/training": "Certifications & Training | Lokman Hakim",
  "/links": "Links & Off the Clock | Lokman Hakim",
  "/ama-admin": "AMA Admin | Lokman Hakim",
};

const RouteAnalytics = () => {
  const location = useLocation();
  const { trackPageView } = useAnalytics();

  useEffect(() => {
    const title = ROUTE_TITLES[location.pathname] ?? ROUTE_TITLES["/"];
    document.title = title;
    if (!location.pathname.startsWith("/ama-admin")) {
      trackPageView(location.pathname + location.search, title);
    }
  }, [location.pathname, location.search, trackPageView]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <RouteAnalytics />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/links" element={<LinksPage />} />
            <Route path="/ama-admin" element={<AmaAdminPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
