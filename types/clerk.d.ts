export {};

declare global {
  /** Set on the server only, and readable in the browser. */
  interface UserPublicMetadata {
    /** True once PostHog has received this account's `signed_up` event. */
    signUpRecorded?: boolean;
  }
}
