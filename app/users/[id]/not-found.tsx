import Link from "next/link";
import { ErrorMessage } from "@/shared/components";
import { ArrowLeft } from "lucide-react";

export default function UserNotFound() {
  return (
    <ErrorMessage
      title="User Not Found"
      message="The user you're looking for doesn't exist."
      action={
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Users
        </Link>
      }
    />
  );
}
