
// Custom hook to mimic Next.js useRouter in a client-side manual routing environment
// This replaces 'next/navigation' for the index.tsx entry point setup
export const useRouter = () => {
  const push = (href: string) => {
    // Dispatch event that index.tsx listens to
    const event = new CustomEvent('navigate', { detail: href });
    window.dispatchEvent(event);
  };

  return {
    push,
    replace: push, // mimic replace with push for this simple router
    back: () => window.history.back(),
    forward: () => window.history.forward(),
    refresh: () => {
        // Optional: Trigger a refresh event if needed, or no-op
    },
    prefetch: () => {}, // No-op
  };
};
