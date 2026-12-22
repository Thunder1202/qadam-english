import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { LEVEL_LESSONS } from "@/data/content";
import { Rich } from "./Rich";

const html = (t: string) => renderToStaticMarkup(<Rich text={t} />);

describe("Rich", () => {
  it("highlights a key word inside an italic example, and italic inside bold", () => {
    expect(html("*It is **on** 5th May.*")).toBe("<em>It is </em><em><mark>on</mark></em><em> 5th May.</em>");
    expect(html("*Much **as***")).toBe("<em>Much </em><em><mark>as</mark></em>");
    expect(html("***have* chi?** Yes")).toBe("<em><mark>have</mark></em><mark> chi?</mark> Yes");
  });
  it("keeps plain bold, italic and struck text as before", () => {
    expect(html("**a** and *b* and ~~c~~")).toBe('<mark>a</mark> and <em>b</em> and <span class="wrong">c</span>');
  });
  it("every style opened in a lesson text is closed again", () => {
    const bad: string[] = [];
    const unbalanced = (t: string) => { // the text after the last mark must be plain
      const n = (re: RegExp) => (t.match(re) ?? []).length;
      const three = n(/\*{3}/g), rest = t.replace(/\*{3}/g, ""), two = (rest.match(/\*{2}/g) ?? []).length, one = (rest.replace(/\*{2}/g, "").match(/\*/g) ?? []).length;
      return (three + two) % 2 !== 0 || (three + one) % 2 !== 0 || n(/~~/g) % 2 !== 0 || /\*{4}/.test(t);
    };
    const walk = (x: unknown, key: string) => {
      if (typeof x === "string") { if (key !== "accepted" && unbalanced(x)) bad.push(x); }
      else if (Array.isArray(x)) x.forEach(y => walk(y, key));
      else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) walk(v, k);
    };
    walk(LEVEL_LESSONS, "");
    expect(bad).toEqual([]);
  });
});
