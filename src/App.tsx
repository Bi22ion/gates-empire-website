import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Chamber from "./pages/Chamber";
import Products from "./pages/Products";
import About from "./pages/About";
import Auth from "./pages/Auth";
import CommandCenter from "./pages/CommandCenter";
import Nexus from "./pages/Nexus";
import Vault from "./pages/Vault";
import Admin from "./pages/Admin";
import Account from "./pages/Account";
import Subscriptions from "./pages/Subscriptions";
import Earnings from "./pages/Earnings";
import Cards from "./pages/Cards";
import Referrals from "./pages/Referrals";
import Settings from "./pages/Settings";
import Projects from "./pages/Projects";
import Documentation from "./pages/Documentation";
import ApiReference from "./pages/ApiReference";
import Community from "./pages/Community";
import Support from "./pages/Support";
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
          <Route path="/chamber" element={<Chamber />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/command-center" element={<CommandCenter />} />
          <Route path="/nexus" element={<Nexus />} />
          <Route path="/vault" element={<Vault />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/account" element={<Account />} />
          <Route path="/subscriptions" element={<Subscriptions />} />
          <Route path="/earnings" element={<Earnings />} />
          <Route path="/cards" element={<Cards />} />
          <Route path="/referrals" element={<Referrals />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/documentation" element={<Documentation />} />
          <Route path="/api-reference" element={<ApiReference />} />
          <Route path="/community" element={<Community />} />
          <Route path="/support" element={<Support />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
