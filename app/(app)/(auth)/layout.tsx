import { NightPage } from "@/components/night-page";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <NightPage>
      <main className="relative flex flex-1 items-center justify-center px-5 pb-20 pt-6">
        {children}
      </main>
    </NightPage>
  );
}
