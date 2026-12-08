import { Interactive } from "remotion";
import "./font";

const WordmarkInner = ({
  children,
  style,
}: {
  readonly children: React.ReactNode;
  readonly style: React.CSSProperties;
}) => (
  <h1 style={{ margin: 0, whiteSpace: "nowrap", lineHeight: 1, ...style }}>
    {children}
  </h1>
);

export const Wordmark = Interactive.create({
  Component: WordmarkInner,
  layout: "none",
  schema: {
    ...Interactive.textSchema,
    ...Interactive.childrenSchema,
  },
});
