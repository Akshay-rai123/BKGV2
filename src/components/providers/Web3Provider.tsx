"use client";

import { RainbowKitProvider, darkTheme, lightTheme } from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { wagmiConfig } from "@/lib/web3/wagmiConfig";
import "@rainbow-me/rainbowkit/styles.css";
import { useState } from "react";
import { useTheme } from "@/lib/theme/ThemeProvider";

export default function Web3Provider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider
          theme={
            isLight
              ? lightTheme({
                  accentColor: "#BD8D36",
                  accentColorForeground: "#FFFFFF",
                  borderRadius: "small",
                  fontStack: "system",
                  overlayBlur: "large",
                })
              : darkTheme({
                  accentColor: "#C9A35A",
                  accentColorForeground: "#0A0A0A",
                  borderRadius: "small",
                  fontStack: "system",
                  overlayBlur: "large",
                })
          }
          modalSize="compact"
          appInfo={{
            appName: "Bober Khan Gold (BKG)",
            learnMoreUrl: "https://bkgwealth.com",
          }}
        >
          {children}
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

