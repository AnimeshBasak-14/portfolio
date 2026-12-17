import { Fragment } from "react";

const BULLET = "• ";
const URL_PATTERN = /(https:\/\/[^\s)]+[^\s).,])/;

/** Article text is stored as plain strings, so URLs are turned into links here. */
const withLinks = (text: string) =>
  text.split(URL_PATTERN).map((part, index) =>
    part.startsWith("https://") ? (
      <a key={index} href={part} className="link" target="_blank" rel="noopener noreferrer">
        {part.replace(/^https:\/\//, "").replace(/\/$/, "")}
      </a>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );

export const Prose = ({ paragraphs }: { paragraphs: string[] }) => {
  const bullets = paragraphs.filter((text) => text.startsWith(BULLET));
  return (
    <div className="grid gap-5 text-soft">
      {paragraphs.map((text) => {
        if (!text.startsWith(BULLET)) return <p key={text}>{withLinks(text)}</p>;
        if (text !== bullets[0]) return null;
        return (
          <ul key={text} className="grid list-disc gap-3 pl-6">
            {bullets.map((bullet) => (
              <li key={bullet}>{withLinks(bullet.slice(BULLET.length))}</li>
            ))}
          </ul>
        );
      })}
    </div>
  );
};
