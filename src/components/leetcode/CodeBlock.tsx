"use client";

import { Highlight, themes, type Language } from "prism-react-renderer";

/** Normalises the CRLF line breaks that the legacy solution strings were saved with. */
function normalise(code: string) {
  return code.replace(/\r\n?/g, "\n").trim();
}

export default function CodeBlock({ code, language = "javascript" }: { code: string; language?: Language }) {
  return (
    <Highlight theme={themes.dracula} code={normalise(code)} language={language}>
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        <pre className={`${className} my-4 overflow-x-auto rounded-lg p-3 text-left text-sm`} style={style}>
          {tokens.map((line, i) => (
            <div key={i} {...getLineProps({ line })} className="table-row">
              <span className="table-cell select-none pr-4 text-right opacity-50">{i + 1}</span>
              <span className="table-cell">
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </span>
            </div>
          ))}
        </pre>
      )}
    </Highlight>
  );
}
