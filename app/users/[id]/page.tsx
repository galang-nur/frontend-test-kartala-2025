import { UserDetailPage } from "@/features/users";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingSpinner } from "@/shared/components";

interface UserPageProps {
  params: Promise<{ id: string }>;
}

export default async function UserPage({ params }: UserPageProps) {
  const { id } = await params;
  const userId = parseInt(id, 10);

  if (isNaN(userId)) {
    notFound();
  }

  return (
    <Suspense fallback={<LoadingSpinner message="Loading user details..." />}>
      <UserDetailPage userId={userId} />
    </Suspense>
  );
}
