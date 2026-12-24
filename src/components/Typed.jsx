import { Dock } from "./Marks.jsx";

/** A headline that the diamond writes line by line, then ends as its full stop. */
export default function Typed({ as = "h2", lines, color, from, written, className = "" }) {
  const Tag = as;
  return (
    <Tag className={`typed ${className}`} data-typed data-written={written ? "" : undefined} data-from={from}>
      {lines.map((line, i) => (
        <span className="line" key={line}>
          <span data-line>{line}</span>
          {i === lines.length - 1 ? <Dock color={color} /> : " "}
        </span>
      ))}
    </Tag>
  );
}
