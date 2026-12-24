import "./AnnouncementBar.css";
type AnnouncementBarProps = {
  message: string;
  backgroundColor?: string;
  textColor?: string;
};

export function AnnouncementBar(props: AnnouncementBarProps) {
  const backgroundColor = props.backgroundColor ?? "var(--color-primary)";
  const textColor = props.textColor ?? "var(--color-text)";
  return (
    <>
      <h1
        className="announcement-bar"
        style={{ color: textColor, backgroundColor: backgroundColor }}
      >
        {props.message}
      </h1>
    </>
  );
}
