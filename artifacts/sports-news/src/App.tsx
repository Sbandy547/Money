import { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Header } from "@/components/Header";
import { CategoryNav } from "@/components/CategoryNav";
import { SidebarDrawer } from "@/components/SidebarDrawer";
import { LoginModal } from "@/components/LoginModal";
import { Home } from "@/pages/Home";
import { ArticleDetail } from "@/pages/ArticleDetail";
import { CategoryDetail } from "@/pages/CategoryDetail";

const queryClient = new QueryClient();

function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-[#E8001E] selection:text-white">
      <SidebarDrawer
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onLoginOpen={() => setLoginOpen(true)}
      />
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
      />
      <Header
        onMenuOpen={() => setSidebarOpen(true)}
        onLoginOpen={() => setLoginOpen(true)}
      />
      <CategoryNav />
      <main className="w-full">
        {children}
      </main>
    </div>
  );
}

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/article/:id" component={ArticleDetail} />
        <Route path="/category/:slug" component={CategoryDetail} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
