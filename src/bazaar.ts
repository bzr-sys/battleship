import { BazaarApp, LoginType, type BazaarOptions } from "@bzr/bazaar";

// e.g., https://battleship.bzr-apps.dev/
const baseURL = window.location.origin + window.location.pathname;
const appId = import.meta.env.VITE_APP_ID;

const config: BazaarOptions = {
  appId: appId,
  loginRedirectUri: `${baseURL}`,
  onApiConnectError: async function (bzr: BazaarApp, message: string) {
    console.log("OnConnectError", message);
    bzr.logOut();
  },
};

if (import.meta.env.DEV) {
  config.bazaarUri = "http://localhost:3377";
}

// Installed as an app, a login popup opens outside the app's window and can't hand the login back
class BattleshipBazaar extends BazaarApp {
  login(options?: Parameters<BazaarApp["login"]>[0]) {
    const installed =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    return super.login(options ?? { type: installed ? LoginType.REDIRECT : LoginType.POPUP_FALLBACK });
  }
}

export const bzr = new BattleshipBazaar(config);
