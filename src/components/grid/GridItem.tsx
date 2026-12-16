import type { HTMLAttributes, ReactNode } from "react";
import { gridItemStyle, type SpanName } from "@/lib/grid";

type GridItemProps = {
  span: SpanName;
  as?: "div" | "li";
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "children">;

export default function GridItem({ span, as: Tag = "div", className, style, children, ...props }: GridItemProps) {
  return (
    <Tag {...props} className={className ? `grid-item ${className}` : "grid-item"} style={{ ...gridItemStyle(span), ...style }}>
      {children}
    </Tag>
  );
}
