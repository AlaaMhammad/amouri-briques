import { createBrowserRouter, Navigate } from "react-router";
import { Root } from "./Root";
import { LandingPage } from "./pages/LandingPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogArticle1 } from "./pages/BlogArticle1";
import { BlogArticle2 } from "./pages/BlogArticle2";
import { BlogArticle3 } from "./pages/BlogArticle3";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { HomePage } from "./pages/HomePage";
import { BookingMainPage } from "./pages/BookingMainPage";
import { BookingDetailsPage } from "./pages/BookingPage";
import { MyBookingsPage } from "./pages/MyBookingsPage";
import { ProfilePage } from "./pages/ProfilePage";
import { AccountInfoPage } from "./pages/AccountInfoPage";
import { SupportPage } from "./pages/SupportPage";
import { TermsPage } from "./pages/TermsPage";
import { PrivacyPage } from "./pages/PrivacyPage";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/blog",
    Component: BlogPage,
  },
  {
    path: "/blog/react-typescript-guide",
    Component: BlogArticle1,
  },
  {
    path: "/blog/mobile-app-best-practices",
    Component: BlogArticle2,
  },
  {
    path: "/blog/choosing-right-development-company",
    Component: BlogArticle3,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegisterPage,
  },
  {
    path: "/forgot-password",
    Component: ForgotPasswordPage,
  },
  {
    path: "/app",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "home", Component: HomePage },
      { path: "booking", Component: BookingMainPage },
      { path: "booking/:serviceId", Component: BookingDetailsPage },
      { path: "my-bookings", Component: MyBookingsPage },
      { path: "profile", Component: ProfilePage },
      { path: "account-info", Component: AccountInfoPage },
      { path: "support", Component: SupportPage },
      { path: "terms", Component: TermsPage },
      { path: "privacy", Component: PrivacyPage },
    ],
  },
]);
