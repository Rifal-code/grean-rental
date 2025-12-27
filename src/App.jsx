import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Index from "./pages/Index";
import Katalog from "./pages/Katalog";
import DetailBarang from "./pages/DetailBarang";
import Kategori from "./pages/Kategori";
import About from "./pages/About";
import CaraSewa from "./pages/CaraSewa";
import Testimoni from "./pages/Testimoni";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/katalog" element={<Katalog />} />
          <Route path="/katalog/:id" element={<DetailBarang />} />
          <Route path="/kategori/:nama" element={<Kategori />} />
          <Route path="/about" element={<About />} />
          <Route path="/cara-sewa" element={<CaraSewa />} />
          <Route path="/testimoni" element={<Testimoni />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
