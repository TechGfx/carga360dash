import { redirect } from "next/navigation";

<<<<<<< HEAD
// Root page redirects based on auth state.
// The Middleware will handle the actual routing logic.
// For now, redirect to login by default - middleware will handle the rest.
export default function Home() {
  // Let middleware handle the routing logic
  // If user is logged in, middleware will allow /dashboard
  // If not, middleware will redirect to /login
  redirect("/login");
=======
// Root page now just redirects to dashboard.
// The Middleware will intercept this:
// 1. If not logged in -> Middleware sends to /login
// 2. If logged in -> Middleware allows access to /dashboard
export default function Home() {
  redirect("/dashboard");
>>>>>>> 9512943437e087233e544770178480df0f8c6177
}