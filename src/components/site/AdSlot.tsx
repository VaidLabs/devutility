type AdSlotProps = {
  label?: string;
  placement?: string;
};

export function AdSlot({ label = "Advertisement", placement = "content" }: AdSlotProps) {
  return (
    <aside
      aria-label={label}
      className="ad-slot"
      data-ad-placement={placement}
    >
      <span>{label}</span>
    </aside>
  );
}
