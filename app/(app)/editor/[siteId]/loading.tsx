import { PageSpinner } from "@/components/page-spinner";

export default function Loading() {
  return (
    <div className="flex h-dvh flex-col bg-editor">
      <div className="h-14 border-b border-white/8 bg-linear-to-b from-[#030c06] to-[#071a0e]" />
      <PageSpinner />
    </div>
  );
}
