import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import TopBanner from "./components/TopBanner";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Index from "./pages/Index";
import About from "./pages/About";
import Overview from "./pages/Overview";
import VisionMission from "./pages/VisionMission";
import Leadership from "./pages/Leadership";
import Facilities from "./pages/Facilities";
import AverageCollegeDay from "./pages/AverageCollegeDay";
import CollegeDetails from "./pages/CollegeDetails";
import AverageSchoolDay from "./pages/AverageSchoolDay";
import SchoolDetails from "./pages/SchoolDetails";
import ProgrammeAcademic from "./pages/ProgrammeAcademic";
import ProgrammeCoScholastic from "./pages/ProgrammeCoScholastic";
import ProgrammeExtraCurricular from "./pages/ProgrammeExtraCurricular";
import Admissions from "./pages/Admissions";
import AdmissionRequirements from "./pages/AdmissionRequirements";
import AdmissionFees from "./pages/AdmissionFees";
import AdmissionScholarships from "./pages/AdmissionScholarships";
import MandatoryDisclosure from "./pages/MandatoryDisclosure";
import Gallery from "./pages/Gallery";
import ResourcesLibrary from "./pages/ResourcesLibrary";
import ResourcesLaboratories from "./pages/ResourcesLaboratories";
import ResourcesStudent from "./pages/ResourcesStudent";
import ResourcesParent from "./pages/ResourcesParent";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <TopBanner />
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Index />} />
              
              {/* About Us Routes */}
              <Route path="/about" element={<About />} />
              <Route path="/overview" element={<Overview />} />
              <Route path="/vision-mission" element={<VisionMission />} />
              <Route path="/leadership" element={<Leadership />} />
              <Route path="/facilities" element={<Facilities />} />
              <Route path="/average-college-day" element={<AverageCollegeDay />} />
              <Route path="/college-details" element={<CollegeDetails />} />
              <Route path="/average-school-day" element={<AverageSchoolDay />} />
              <Route path="/school-details" element={<SchoolDetails />} />
              
              {/* Programme Routes */}
              <Route path="/programme/academic" element={<ProgrammeAcademic />} />
              <Route path="/programme/co-scholastic" element={<ProgrammeCoScholastic />} />
              <Route path="/programme/extra-curricular" element={<ProgrammeExtraCurricular />} />
              
              {/* Admission Routes */}
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/admission/requirements" element={<AdmissionRequirements />} />
              <Route path="/admission/fees" element={<AdmissionFees />} />
              <Route path="/admission/scholarships" element={<AdmissionScholarships />} />
              
              {/* Other Routes */}
              <Route path="/mandatory-disclosure" element={<MandatoryDisclosure />} />
              <Route path="/gallery" element={<Gallery />} />
              
              {/* Resources Routes */}
              <Route path="/resources/library" element={<ResourcesLibrary />} />
              <Route path="/resources/laboratories" element={<ResourcesLaboratories />} />
              <Route path="/resources/student-resources" element={<ResourcesStudent />} />
              <Route path="/resources/parent-resources" element={<ResourcesParent />} />
              
              <Route path="/blog" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
