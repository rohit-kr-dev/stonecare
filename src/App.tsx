import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Tour from "./pages/Tour";
import Buyers from "./pages/Buyers";
import Investors from "./pages/Investors";
import Agents from "./pages/Agents";
// Removed Developers import
import Employees from "./pages/Employees";
import OakstoneCeleste from "./pages/OakstoneCeleste";
import Luxury3BHKWhitefield from "./pages/Luxury3BHKWhitefield";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/tour" element={<Tour />} />
          <Route path="/buyers" element={<Buyers />} />
          <Route path="/investors" element={<Investors />} />
          <Route path="/agents" element={<Agents />} />
          <Route path="/oakstone-celeste" element={<OakstoneCeleste />} />
          <Route path="/luxury-3bhk-whitefield" element={<Luxury3BHKWhitefield />} />
          {/* Removed Developers route */}
          <Route path="/employees" element={<Employees />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;