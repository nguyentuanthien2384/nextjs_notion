import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function Loading() {
  return (
    <div role="status">
      <LoadingSpinner size={32} aria-hidden="true" />
      <span className="sr-only">Loading authentication…</span>
    </div>
  );
}
