import { redirect } from "next/navigation";

// Root page now just redirects to dashboard.
// The Middleware will intercept this:
// 1. If not logged in -> Middleware sends to /login
// 2. If logged in -> Middleware allows access to /dashboard
export default function Home() {
  redirect("/dashboard");
}