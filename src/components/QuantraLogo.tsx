export default function QuantraLogo({ size = "default" }: { size?: "default" | "small" }) {
  const iconSize = size === "small" ? 32 : 44;
  const textSize = size === "small" ? "text-xl" : "text-2xl";

  return (
    <div className="flex items-center gap-2.5">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer hexagon */}
        <path
          d="M22 2L39.3 11.5V30.5L22 40L4.7 30.5V11.5L22 2Z"
          stroke="#4F6EF7"
          strokeWidth="2.5"
          fill="none"
        />
        {/* Inner hexagon */}
        <path
          d="M22 10L31.5 15.5V26.5L22 32L12.5 26.5V15.5L22 10Z"
          stroke="#4F6EF7"
          strokeWidth="1.8"
          fill="none"
        />
        {/* Center dot */}
        <circle cx="22" cy="21" r="2.5" fill="#4F6EF7" />
        {/* Top connector line */}
        <line x1="22" y1="2" x2="22" y2="10" stroke="#22C55E" strokeWidth="2" />
      </svg>
      <span className={`${textSize} font-bold tracking-wide text-primary`}>
        QUANTRA
      </span>
    </div>
  );
}
