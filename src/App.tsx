import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts
import { Layout } from "./pages/Layout";
import { Dashboard } from "./pages/Dashboard";

// Pages
import { HomePage } from "./pages/HomePage";
import { CoursesPage } from "./pages/CoursesPage";
import { CourseDetailPage } from "./pages/CourseDetailPage";
import { DashboardOverview } from "./pages/DashboardOverview";
import { DashboardCourses } from "./pages/DashboardCourses";
import NotFound from "./pages/NotFound";
import { StudentSatisfactionHero } from "./pages/StudentSatisfactionHero";
import SatisfactionPage from "./pages/SatisfactionPage";
import FaqSection from "./pages/FaqSection";
import { LoginPage } from "./pages/LoginPage";
import { SignUpSection } from "./pages/SignUpPage";
import AboutPage from "./pages/AboutPage";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Routes publiques avec Layout principal */}
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="StudentSatisfactionHero" element={<StudentSatisfactionHero />} />
            <Route path="faqsection" element={<FaqSection/>} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="courses/create" element={<CourseDetailPage />} />
            <Route path="courses/:courseId" element={<CourseDetailPage />} />
            <Route path="satisfaction" element={<SatisfactionPage/>} />
            <Route path="about-page" element={<AboutPage/>} />
          </Route>

          {/* Routes d'authentification (sans layout) */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpSection />} />

          {/* Routes du dashboard (avec layout dashboard) */}
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<DashboardOverview />} />
            <Route path="courses" element={<DashboardCourses />} />
          </Route>

          {/* Route 404 */}
          <Route path="*" element={<NotFound />} />

          
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;