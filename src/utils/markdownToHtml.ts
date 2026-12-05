import { remark } from "remark";
import html from "remark-html";

const markdownProcessor = remark().use(html);

/**
 * Converts legacy rendered HTML (previously cached in localStorage) back into Markdown
 * so old and new messages pass uniformly through the same remark pipeline.
 */
function legacyHtmlToMarkdown(input: string): string {
  return input
    .replace(/<a\s+[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gi, "[$2]($1)")
    .replace(/<h([1-6])[^>]*>(.*?)<\/h\1>/gi, (_, level: string, text: string) => {
      return `${"#".repeat(Number(level))} ${text}\n\n`;
    })
    .replace(/<(strong|b)[^>]*>(.*?)<\/\1>/gi, "**$2**")
    .replace(/<(em|i)[^>]*>(.*?)<\/\1>/gi, "*$2*")
    .replace(/<pre[^>]*><code[^>]*>([\s\S]*?)<\/code><\/pre>/gi, "\n```\n$1\n```\n")
    .replace(/<code[^>]*>(.*?)<\/code>/gi, "`$1`")
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, "- $1\n")
    .replace(/<\/(ul|ol)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Wraps bare https:// or http:// URLs in Markdown link syntax outside of
 * fenced code blocks, inline code, and existing Markdown links.
 */
function autolinkBareUrls(markdown: string): string {
  const segments = markdown.split(/(```[\s\S]*?```|`[^`\n]+`|\[[^\]]+\]\([^)]+\))/g);
  return segments
    .map((segment, index) => {
      // Odd indices are matched code blocks, inline code, or existing markdown links
      if (index % 2 === 1) return segment;
      return segment.replace(/https?:\/\/[^\s<>"')\]]+/g, (url) => {
        const trailingMatch = url.match(/[.,!?;:]+$/);
        const cleanUrl = trailingMatch
          ? url.slice(0, url.length - trailingMatch[0].length)
          : url;
        const suffix = trailingMatch ? trailingMatch[0] : "";
        return `[${cleanUrl}](${cleanUrl})${suffix}`;
      });
    })
    .join("");
}

/**
 * Renders Markdown safely to sanitized HTML for ParasBot bubbles.
 */
export function renderMarkdownToHtml(rawContent: string): string {
  if (!rawContent) return "";

  let content = rawContent.trim();

  // Handle legacy HTML messages stored in localStorage prior to Markdown-only storage
  if (/^\s*<(p|ul|ol|h[1-6]|pre|blockquote|div)\b/i.test(content)) {
    content = legacyHtmlToMarkdown(content);
  }

  // Unwrap accidental outer ```markdown ... ``` fence if present
  const outerFenceMatch = content.match(
    /^```(?:markdown|md)?\s*\r?\n([\s\S]*?)\r?\n```\s*$/i
  );
  if (outerFenceMatch) {
    content = outerFenceMatch[1].trim();
  }

  const prepared = autolinkBareUrls(content);
  const rendered = markdownProcessor.processSync(prepared).toString().trim();

  // Open links safely in a new tab
  return rendered.replace(
    /<a\s+href=/gi,
    '<a target="_blank" rel="noopener noreferrer" href='
  );
}
