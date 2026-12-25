import "./AnnouncementBar.css";
import { useState } from "react";
import { X } from "lucide-react";

type AnnouncementBarProps = {
  message: string;
  backgroundColor?: string;
  textColor?: string;
};

export function AnnouncementBar(props: AnnouncementBarProps) {
  const backgroundColor = props.backgroundColor ?? "var(--color-primary)";
  const textColor = props.textColor ?? "var(--color-on-primary)";

  const [isVisible, setIsVisible] = useState(true);
  if (!isVisible) {
    return null;
  }

  return (
    <div
      style={{ color: textColor, backgroundColor: backgroundColor }}
      className="announcement-bar"
    >
      <span>{props.message}</span>
      <button
        type="button"
        onClick={() => setIsVisible(false)}
        aria-label="close announcement"
      >
        <X size={18} strokeWidth={2} />
      </button>
    </div>
  );
}
