import Link from "next/link";
import { ErrorMessage } from "@/shared/components";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <ErrorMessage
      title="Page Not Found"
      message="The page you're looking for doesn't exist."
      action={
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition"
        >
          <Home className="w-4 h-4" />
          Go Home
        </Link>
      }
    />
  );
}
