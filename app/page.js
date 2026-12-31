import { Suspense } from "react";
import Drive from "@/components/Drive";

// Drive reads the open folder from the URL, and Next.js asks us to wrap
// components that do that in <Suspense>.
export default function Page() {
  return (
    <Suspense>
      <Drive />
    </Suspense>
  );
}
