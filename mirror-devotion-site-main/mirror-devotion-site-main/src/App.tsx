import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Contact from "./pages/Contact";
import GenericPage from "./pages/GenericPage";
import NotFound from "./pages/NotFound";
import StateSamitiPage from "./pages/StateSamitiPage";
import DiwaliPujaPage from "./pages/DiwaliPujaPage";
import MaharashtraSahajDarshanPage from "./pages/MaharashtraSahajDarshanPage";
import DownloadPage from "./pages/DownloadPage";
import AgamiKaryakramPage from "./pages/AgamiKaryakramPage";
import NsysMaharashtraPage from "./pages/NsysMaharashtraPage";
import MaharashtraSahajyogaPage from "./pages/MaharashtraSahajyogaPage";
import MahitiPatrakPage from "./pages/MahitiPatrakPage";
import ChaitanyarathPage from "./pages/ChaitanyarathPage";
import NirmalNarishaktiPage from "./pages/NirmalNarishaktiPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/diwali-puja" element={<DiwaliPujaPage />} />
          <Route path="/agami-karyakram" element={<AgamiKaryakramPage />} />
          <Route path="/nsys-maharashtra" element={<NsysMaharashtraPage />} />
          <Route path="/maharashtra-sahajyoga" element={<MaharashtraSahajyogaPage />} />
          <Route path="/chaitanyarath" element={<ChaitanyarathPage />} />
          <Route path="/maharashtra-sahaj-darshan" element={<MaharashtraSahajDarshanPage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/newsletter" element={<MahitiPatrakPage />} />
          <Route path="/nirmal-narishakti" element={<NirmalNarishaktiPage />} />
          <Route path="/donations" element={<GenericPage />} />
          <Route path="/samiti/state" element={<StateSamitiPage />} />
          <Route path="/samiti/division" element={<GenericPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
