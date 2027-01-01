import { describe, expect, it } from "vitest";
import { linkAddress } from "./link-address";
import { setAlign, setBold, setItalic } from "./text-style";

describe("text styles", () => {
  it("replaces the old choice at every screen size", () => {
    expect(setBold("font-medium md:font-semibold p-2", true)).toBe("p-2 font-bold");
    expect(setBold("font-[650] hover:font-bold!", false)).toBe("font-normal");
    expect(setItalic("italic md:not-italic", true)).toBe("italic");
    expect(setAlign("text-left md:text-right text-lg", "center")).toBe("text-lg text-center");
  });

  it("leaves classes alone that only look alike", () => {
    const others = "font-display font-body text-[42px] text-muted text-balance";
    expect(setBold(others, true)).toBe(`${others} font-bold`);
    expect(setAlign(others, "right")).toBe(`${others} text-right`);
  });

  it("moves a box with a maximum width along, and back", () => {
    const centered = setAlign("max-w-[940px] mt-3", "center");
    expect(centered).toBe("max-w-[940px] mt-3 text-center mx-auto");
    expect(setAlign(centered, "right")).toBe("max-w-[940px] mt-3 text-right ml-auto");
    expect(setAlign(centered, "left")).toBe("max-w-[940px] mt-3 text-left");
  });
});

describe("linkAddress", () => {
  it.each([
    ["", null],
    ["  ", null],
    ["github.com/maya", "https://github.com/maya"],
    ["example.com:8080/a b", "example.com:8080/a b"],
    ["example.com?x=1", "https://example.com?x=1"],
    ["http://a.example", "http://a.example"],
    ["maya@okafor.dev", "mailto:maya@okafor.dev"],
    ["+351 912 345 678", "tel:+351912345678"],
    ["#work", "#work"],
    ["javascript:alert(1)", "javascript:alert(1)"],
    ["work", "work"],
  ])("%j becomes %j", (typed, address) => expect(linkAddress(typed)).toBe(address));
});
