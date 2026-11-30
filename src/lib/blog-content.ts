import type { ArticleBlock, ArticleRun } from "@/lib/neosporin-article";

function runsToText(runs: ArticleRun[]) {
  return runs.map((run) => run.text).join("");
}

export function blocksToContentText(blocks: ArticleBlock[]) {
  const lines: string[] = [];
  for (const block of blocks) {
    if (block.type === "image") continue;
    if (block.type === "h2") {
      lines.push(`## ${runsToText(block.inlines)}`);
      lines.push("");
      continue;
    }
    if (block.type === "h3") {
      lines.push(`### ${runsToText(block.inlines)}`);
      lines.push("");
      continue;
    }
    if (block.type === "li") {
      const indent = "  ".repeat(block.depth ?? 0);
      const bullet = block.ordered ? "1." : "-";
      lines.push(`${indent}${bullet} ${runsToText(block.inlines)}`);
      continue;
    }
    lines.push(runsToText(block.inlines));
    lines.push("");
  }
  return lines.join("\n").trim();
}

export function contentTextToBlocks(
  content: string,
  image?: { src: string; alt: string; caption?: string },
) {
  const blocks: ArticleBlock[] = [];
  if (image?.src) {
    blocks.push({
      type: "image",
      src: image.src,
      alt: image.alt || "",
      caption: image.caption || image.alt || "",
    });
  }

  const lines = content.replace(/\r\n/g, "\n").split("\n");
  let paragraph: string[] = [];

  function flushParagraph() {
    const text = paragraph.join(" ").trim();
    paragraph = [];
    if (!text) return;
    blocks.push({ type: "p", inlines: [{ text }] });
  }

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();
    if (!trimmed) {
      flushParagraph();
      continue;
    }
    if (trimmed.startsWith("## ")) {
      flushParagraph();
      blocks.push({ type: "h2", inlines: [{ text: trimmed.slice(3).trim(), bold: true }] });
      continue;
    }
    if (trimmed.startsWith("### ")) {
      flushParagraph();
      blocks.push({ type: "h3", inlines: [{ text: trimmed.slice(4).trim() }] });
      continue;
    }
    const listMatch = /^( *)([-*]|\d+\.)\s+(.*)$/.exec(line);
    if (listMatch) {
      flushParagraph();
      const depth = Math.floor(listMatch[1].length / 2);
      const ordered = /^\d+\./.test(listMatch[2]);
      blocks.push({
        type: "li",
        depth,
        ordered,
        inlines: [{ text: listMatch[3] }],
      });
      continue;
    }
    paragraph.push(trimmed);
  }
  flushParagraph();
  return blocks;
}
