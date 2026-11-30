import React from "react";
import Highlight, { defaultProps } from "prism-react-renderer";
import dracula from "prism-react-renderer/themes/dracula";

const stripKey = ({ key, ...props }) => props;

const HighlightComponent = ({ code }) => (
  <Highlight {...defaultProps} theme={dracula} code={code} language="jsx">
    {({ className, style, tokens, getLineProps, getTokenProps }) => (
      <pre className={`${className} text-left my-4 p-2 overflow-auto rounded-lg`} style={style}>
        {tokens.map((line, i) => (
          <div key={i} {...stripKey(getLineProps({ line, className: "table-row" }))}>
            <span className="table-cell text-right pr-4 select-none opacity-50">{i + 1}</span>
            <span className="table-cell">
              {line.map((token, key) => (
                <span key={key} {...stripKey(getTokenProps({ token }))} />
              ))}
            </span>
          </div>
        ))}
      </pre>
    )}
  </Highlight>
);

export default HighlightComponent;
