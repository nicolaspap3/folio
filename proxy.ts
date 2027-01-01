import { clerkMiddleware } from "@clerk/nextjs/server";

// Routes are public by default. Each private page and server action checks the user itself.
export default clerkMiddleware();

export const config = {
  matcher: [
    // Everything except Next.js files, published sites (/s/*) and static files.
    "/((?!_next|s/|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
