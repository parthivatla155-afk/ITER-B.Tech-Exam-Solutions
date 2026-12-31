import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import { Check, Copy } from 'lucide-react';

interface MarkdownMathProps {
  content: string;
  className?: string;
  inline?: boolean;
}

function CodeBlock({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const rawCode = String(children ?? '').replace(/\n$/, '');
  const langMatch = /language-(\w+)/.exec(className || '');
  const language = langMatch ? langMatch[1] : 'code';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="my-3 overflow-hidden rounded-md border border-slate-200 bg-slate-950 font-mono text-xs text-slate-100">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3 py-1.5">
        <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-3.5 leading-relaxed">
        <code>{rawCode}</code>
      </pre>
    </div>
  );
}

function isTableRowLine(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.length >= 3;
}

function normalizeMarkdownTables(markdown: string): string {
  const lines = markdown.split('\n');
  const out: string[] = [];
  let inCodeFence = false;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      inCodeFence = !inCodeFence;
      out.push(line);
      continue;
    }

    if (!inCodeFence && line.trim() === '') {
      let prevIdx = out.length - 1;
      while (prevIdx >= 0 && out[prevIdx].trim() === '') prevIdx -= 1;

      let nextIdx = i + 1;
      while (nextIdx < lines.length && lines[nextIdx].trim() === '') nextIdx += 1;

      if (
        prevIdx >= 0 &&
        nextIdx < lines.length &&
        isTableRowLine(out[prevIdx]) &&
        isTableRowLine(lines[nextIdx])
      ) {
        continue;
      }
    }

    out.push(line);
  }

  return out.join('\n');
}

export function MarkdownMath({ content, className = '', inline = false }: MarkdownMathProps) {
  const Wrapper = inline ? 'span' : 'div';
  const wrapperClass = inline ? className : `exam-prose ${className}`;
  const normalizedContent = inline ? content : normalizeMarkdownTables(content);

  return (
    <Wrapper className={wrapperClass}>
      <ReactMarkdown
        remarkPlugins={[remarkMath, remarkGfm]}
        rehypePlugins={[rehypeKatex]}
        components={{
          p({ children }) {
            return inline ? <>{children}</> : <p>{children}</p>;
          },
          table({ children, ...rest }) {
            return (
              <div className="my-3 overflow-x-auto">
                <table {...rest}>{children}</table>
              </div>
            );
          },
          code(props) {
            const { className: codeClassName, children, ...rest } = props;
            const text = String(children ?? '');
            const isBlock = !inline && (Boolean(codeClassName) || text.includes('\n'));
            if (!isBlock) {
              return (
                <code className={codeClassName} {...rest}>
                  {children}
                </code>
              );
            }
            return <CodeBlock className={codeClassName}>{children}</CodeBlock>;
          },
          pre({ children }) {
            return <>{children}</>;
          },
        }}
      >
        {normalizedContent}
      </ReactMarkdown>
    </Wrapper>
  );
}
