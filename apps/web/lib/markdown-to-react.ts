import type { Root as HastRoot } from "hast";
import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import type { ReactElement } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

/*
 * Renders a lesson's Markdown the way a reader of `/llms.txt` or the Markdown
 * routes would parse it, so the tests can check that every lesson still has its
 * headings and leaks no JSX. The lesson page serves the MDX itself.
 */
const processor = unified().use(remarkParse).use(remarkGfm).use(remarkRehype);

export const markdownToReact = (markdown: string): ReactElement =>
  toJsxRuntime(processor.runSync(processor.parse(markdown)) as HastRoot, {
    Fragment,
    jsx,
    jsxs,
  });
