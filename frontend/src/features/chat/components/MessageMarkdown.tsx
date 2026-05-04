import React, { useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";

interface MessageMarkdownProps {
  text: string;
}

const highlightCode = (code: string) => {
  // Split code into tokens (comments, strings, HTML/JSX tags, keywords, numbers)
  const regex = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[\s\S]*?`|<\/?[a-zA-Z0-9]+(?:\s+[^>]*?)?>|\b(?:import|export|default|from|function|const|let|var|return|if|else|for|while|try|catch|async|await|class|extends|new|true|false|null|undefined)\b|\b\d+\b)/g;

  const parts = code.split(regex);
  return parts.map((part, i) => {
    if (!part) return null;

    // Comments (green)
    if (part.startsWith("//") || part.startsWith("/*")) {
      return <span key={i} className="text-gray-500 dark:text-gray-400 italic select-text">{part}</span>;
    }
    // Strings (orange/emerald)
    if (part.startsWith('"') || part.startsWith("'") || part.startsWith('`')) {
      return <span key={i} className="text-emerald-600 dark:text-emerald-400 select-text">{part}</span>;
    }
    // JSX / HTML tags (blue/indigo)
    if (part.startsWith("<") && part.endsWith(">")) {
      return <span key={i} className="text-indigo-600 dark:text-blue-400 select-text">{part}</span>;
    }
    // Keywords (purple/pink)
    if (/^(?:import|export|default|from|function|const|let|var|return|if|else|for|while|try|catch|async|await|class|extends|new|true|false|null|undefined)$/.test(part)) {
      return <span key={i} className="text-purple-600 dark:text-pink-400 font-semibold select-text">{part}</span>;
    }
    // Numbers (amber/yellow)
    if (/^\d+$/.test(part)) {
      return <span key={i} className="text-amber-600 dark:text-amber-400 select-text">{part}</span>;
    }

    return part;
  });
};

const CodeBlock: React.FC<{ code: string; language: string }> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="w-full my-4 rounded-xl overflow-hidden select-text shadow-sm dark:shadow-none border transition animate-fade-in duration-200"
      style={{
        backgroundColor: "var(--code-bg)",
        borderColor: "var(--code-border)"
      }}
    >
      {/* Code Block Header */}
      <div 
        className="flex items-center justify-between px-4 py-2 border-b select-none text-xs font-mono tracking-wider transition"
        style={{
          backgroundColor: "var(--code-header-bg)",
          borderColor: "var(--code-border)",
          color: "var(--msg-text)"
        }}
      >
        <span className="uppercase font-semibold">{language || "code"}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 hover:opacity-80 transition cursor-pointer outline-none select-none"
        >
          {copied ? (
            <>
              <CheckIcon className="w-3.5 h-3.5 text-green-500" />
              <span className="text-green-500 font-medium">Copied!</span>
            </>
          ) : (
            <>
              <CopyIcon className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Block Content */}
      <div className="p-4 overflow-x-auto">
        <pre 
          className="font-mono text-[13px] md:text-sm leading-relaxed whitespace-pre transition"
          style={{ color: "var(--code-text)" }}
        >
          {highlightCode(code)}
        </pre>
      </div>
    </div>
  );
};

const renderInline = (text: string) => {
  const lineParts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  return lineParts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) {
      return (
        <strong 
          key={i} 
          className="font-bold px-1 py-0 rounded-sm border transition inline mx-0.5"
          style={{
            backgroundColor: "var(--inline-code-bg)",
            color: "var(--inline-code-text)",
            borderColor: "var(--inline-code-border)"
          }}
        >
          {p.slice(2, -2)}
        </strong>
      );
    }
    if (p.startsWith("`") && p.endsWith("`")) {
      return (
        <code 
          key={i} 
          className="font-mono text-[0.88em] px-1 py-0 rounded-sm border transition inline mx-0.5"
          style={{
            backgroundColor: "var(--inline-code-bg)",
            color: "var(--inline-code-text)",
            borderColor: "var(--inline-code-border)"
          }}
        >
          {p.slice(1, -1)}
        </code>
      );
    }
    return p;
  });
};

const isCodeParagraph = (line: string) => {
  return (
    line.startsWith("import ") ||
    line.startsWith("export ") ||
    line.startsWith("function ") ||
    line.startsWith("const ") ||
    line.startsWith("class ") ||
    line.includes("onSubmit=") ||
    line.includes("handleChange") ||
    line.includes("useState(")
  );
};

export const MessageMarkdown: React.FC<MessageMarkdownProps> = ({ text }) => {
  // Extremely permissive splitter supporting unclosed backticks
  const blockParts = text.split(/(```[a-zA-Z0-9+#]*[\s\S]*?(?:```|$))/g);

  return (
    <div 
      className="w-full select-text leading-relaxed text-sm md:text-[15px]"
      style={{ color: "var(--msg-text)" }}
    >
      {blockParts.map((part, index) => {
        if (part.startsWith("```")) {
          const lines = part.split("\n");
          const firstLine = lines[0].replace("```", "").trim();
          const language = firstLine || "text";
          const codeLines = lines.slice(1);
          if (codeLines[codeLines.length - 1] === "```") {
            codeLines.pop();
          }
          const code = codeLines.join("\n");

          return <CodeBlock key={index} code={code} language={language} />;
        }

        // Process line by line
        return part.split("\n").map((line, idx) => {
          if (!line && idx > 0) return <div key={idx} className="h-2" />;

          // Falling back to beautiful custom syntax card if standard code patterns found in unformatted text
          if (isCodeParagraph(line)) {
            return <CodeBlock key={idx} code={line} language="react" />;
          }

          // 1. Check for Horizontal Rule
          if (/^---+\s*$/.test(line)) {
            return <hr key={idx} className="my-4 border-t border-gray-200/50 dark:border-white/10" />;
          }

          // 2. Check for Blockquote
          if (line.startsWith(">")) {
            const textContent = line.slice(1).trim();
            return (
              <blockquote key={idx} className="my-3 pl-4 border-l-4 border-purple-500/50 text-gray-600 dark:text-gray-400 italic">
                {renderInline(textContent)}
              </blockquote>
            );
          }

          // 3. Check for Headers
          if (line.startsWith("#")) {
            const levelMatch = line.match(/^#+/);
            if (levelMatch) {
              const level = levelMatch[0].length;
              const textContent = line.slice(level).trim();
              const style = "font-bold text-gray-900 dark:text-white select-text tracking-tight mt-4 mb-2 ";
              if (level === 1) return <h1 key={idx} className={style + "text-2xl md:text-3xl"}>{renderInline(textContent)}</h1>;
              if (level === 2) return <h2 key={idx} className={style + "text-xl md:text-2xl"}>{renderInline(textContent)}</h2>;
              if (level === 3) return <h3 key={idx} className={style + "text-lg md:text-xl"}>{renderInline(textContent)}</h3>;
              return <h4 key={idx} className={style + "text-base md:text-lg"}>{renderInline(textContent)}</h4>;
            }
          }

          // 4. Tables parsing
          if (line.startsWith("|") && line.endsWith("|")) {
            // Divider row: |---|---| or similar -> skip
            if (/^[|\s\-:.]+$/.test(line)) return null;

            const cells = line.split("|").slice(1, -1).map(c => c.trim());
            return (
              <div key={idx} className="overflow-x-auto my-2 border border-gray-200/50 dark:border-white/10 rounded-lg">
                <table className="min-w-full divide-y divide-gray-200/50 dark:divide-white/10">
                  <tbody className="divide-y divide-gray-200/50 dark:divide-white/10">
                    <tr className="bg-gray-50/50 dark:bg-white/5">
                      {cells.map((cell, id) => (
                        <td key={id} className="px-4 py-2 text-sm font-medium">
                          {renderInline(cell)}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            );
          }

          // 5. Lists: Numbered & Bullets
          if (/^\d+\.\s/.test(line)) {
            const match = line.match(/^\d+\.\s/)![0];
            const restOfLine = line.slice(match.length);
            return (
              <div key={idx} className="flex gap-2 mt-1.5 mb-1.5 font-medium" style={{ color: "var(--msg-text)" }}>
                <span className="font-extrabold select-none min-w-[24px]">
                  {match.trim()}
                </span>
                <span className="flex-1">{renderInline(restOfLine)}</span>
              </div>
            );
          }

          if (/^-\s/.test(line) || /^\*\s/.test(line)) {
            const restOfLine = line.slice(2);
            return (
              <div key={idx} className="flex gap-2 mt-1 mb-1 ml-5">
                <span className="font-black select-none" style={{ color: "var(--msg-text)" }}>•</span>
                <span className="flex-1">{renderInline(restOfLine)}</span>
              </div>
            );
          }

          // Paragraph
          return (
            <p key={idx} className="leading-relaxed my-2.5 min-h-[1.25rem]">
              {renderInline(line)}
            </p>
          );
        });
      })}
    </div>
  );
};
