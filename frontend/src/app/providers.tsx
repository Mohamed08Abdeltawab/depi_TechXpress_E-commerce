import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { ShopProvider } from "../context/ShopContext";
import { LanguageProvider, useLanguage } from "../context/LanguageContext";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false, staleTime: 60_000 },
  },
});

function AppToaster() {
  const { isRTL } = useLanguage();
  return <Toaster richColors theme="light" position={isRTL ? "top-left" : "top-right"} />;
}

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <ShopProvider>
          {children}
          <AppToaster />
        </ShopProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}
