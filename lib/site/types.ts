import type { Theme } from "./theme";

declare const cleaned: unique symbol;

/**
 * HTML that went through the filter in clean.ts, which is the only place that
 * makes one. Saving or rendering any other string is a type error.
 */
export type CleanHtml = string & { readonly [cleaned]: true };

export type Section = {
  /** Made from the name when the section is added. `#projects` links point at it. */
  readonly id: string;
  readonly name: string;
  readonly html: CleanHtml;
  readonly hidden: boolean;
};

export type PageInfo = {
  readonly title: string;
  readonly description: string;
  /** From our own image storage. */
  readonly shareImage: string | null;
};

/** One site. Change it only with the functions in operations.ts. */
export type Site = {
  readonly theme: Theme;
  readonly page: PageInfo;
  readonly sections: readonly Section[];
};

export type { Theme };
