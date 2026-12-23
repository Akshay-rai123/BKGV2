import { createConfig, http } from "wagmi";
import { connectorsForWallets } from "@rainbow-me/rainbowkit";
import {
  injectedWallet,
  metaMaskWallet,
  braveWallet,
  coinbaseWallet,
  phantomWallet,
  okxWallet,
  trustWallet,
  rabbyWallet,
  rainbowWallet,
  walletConnectWallet,
} from "@rainbow-me/rainbowkit/wallets";
import { mainnet, bsc, avalanche } from "./chains";

// Use public demo ID or env ID for WalletConnect v2 relay
const PROJECT_ID =
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "3fcc6bba6f1de962d911bb5b5c3dba68";

const connectors = connectorsForWallets(
  [
    {
      groupName: "Detected & Popular",
      wallets: [
        injectedWallet,
        metaMaskWallet,
        braveWallet,
        coinbaseWallet,
        phantomWallet,
        okxWallet,
      ],
    },
    {
      groupName: "More Wallets",
      wallets: [
        trustWallet,
        rabbyWallet,
        rainbowWallet,
        walletConnectWallet,
      ],
    },
  ],
  {
    appName: "BKG Sovereign Gold Platform",
    projectId: PROJECT_ID,
  }
);

export const wagmiConfig = createConfig({
  chains: [mainnet, bsc, avalanche],
  connectors,
  transports: {
    [mainnet.id]: http("https://eth.llamarpc.com"),
    [bsc.id]: http("https://bsc-dataseed.binance.org"),
    [avalanche.id]: http("https://api.avax.network/ext/bc/C/rpc"),
  },
  ssr: true,
});

declare module "wagmi" {
  interface Register {
    config: typeof wagmiConfig;
  }
}
