import { redirect } from "next/navigation";

// Root page redirects based on auth state.
// The Middleware will handle the actual routing logic.
// For now, redirect to login by default - middleware will handle the rest.
export default function Home() {
  // Let middleware handle the routing logic
  // If user is logged in, middleware will allow /dashboard
  // If not, middleware will redirect to /login
  redirect("/login");
}