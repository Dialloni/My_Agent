// Flat surface card: 1px border, 16px radius, 20px padding. No shadow.
export default function Card({ children, className = "", as: Tag = "div", ...rest }) {
  return (
    <Tag className={`bg-surface border border-border rounded-card p-5 ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
