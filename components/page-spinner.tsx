import { Icon } from "@/components/icons";

/** Fills the space under a page's header while its content loads. */
export function PageSpinner() {
  return (
    <div role="status" className="relative grid flex-1 place-items-center pb-40 text-lime">
      <Icon name="spinner" className="size-6 animate-spin" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
