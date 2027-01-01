import { Icon } from "@/components/icons";

/** Holds the place of Clerk's sign-in and sign-up cards until they load. */
export function AuthLoading() {
  return (
    <div
      role="status"
      className="grid h-[420px] w-[400px] max-w-full place-items-center rounded-2xl bg-white text-green"
    >
      <Icon name="spinner" className="size-6 animate-spin" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
