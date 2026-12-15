import { LoadingState } from "@/components/StatusMessage";

export default function Loading() {
  return (
    <LoadingState message="Loading the newsroom. If the server was asleep this can take up to a minute." />
  );
}
