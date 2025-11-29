import { UsersPage } from "@/features/users";
import { Suspense } from "react";
import { LoadingSpinner } from "@/shared/components";

export default function HomePage() {
  return (
    <Suspense fallback={<LoadingSpinner message="Loading users..." />}>
      <UsersPage />
    </Suspense>
  );
}
