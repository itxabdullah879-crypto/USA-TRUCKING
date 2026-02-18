import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./pages/Home";
import { Pricing } from "./pages/Pricing";
import { AboutUs } from "./pages/AboutUs";
import { WhyChooseUs } from "./pages/WhyChooseUs";
import { FAQ } from "./pages/FAQ";
import { Contact } from "./pages/Contact";
import { GetStarted } from "./pages/GetStarted";
import { SemiTruckDispatch } from "./pages/services/SemiTruckDispatch";
import { FlatbedDispatch } from "./pages/services/FlatbedDispatch";
import { StepdeckDispatch } from "./pages/services/StepdeckDispatch";
import { ReeferDispatch } from "./pages/services/ReeferDispatch";
import { DryVanDispatch } from "./pages/services/DryVanDispatch";
import { PowerOnlyDispatch } from "./pages/services/PowerOnlyDispatch";
import { HotshotDispatch } from "./pages/services/HotshotDispatch";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "pricing", Component: Pricing },
      { path: "about", Component: AboutUs },
      { path: "why-choose-us", Component: WhyChooseUs },
      { path: "faq", Component: FAQ },
      { path: "contact", Component: Contact },
      { path: "get-started", Component: GetStarted },
      { path: "services/semi-truck", Component: SemiTruckDispatch },
      { path: "services/flatbed", Component: FlatbedDispatch },
      { path: "services/stepdeck", Component: StepdeckDispatch },
      { path: "services/reefer", Component: ReeferDispatch },
      { path: "services/dry-van", Component: DryVanDispatch },
      { path: "services/power-only", Component: PowerOnlyDispatch },
      { path: "services/hotshot", Component: HotshotDispatch },
    ],
  },
]);
