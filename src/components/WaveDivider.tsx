interface WaveDividerProps {
  fillColor: string;
  height?: string;
  flip?: boolean;
}

export default function WaveDivider({
  fillColor,
  height = "35px",
  flip = false,
}: WaveDividerProps) {
  return (
    <div className="wave-divider">
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        style={{ height, transform: flip ? "scaleX(-1)" : undefined }}
      >
        <path
          d={
            flip
              ? "M0,0 C800,120 1050,0 1200,0 V0 H0 Z"
              : "M0,0 C150,0 400,120 1200,0 V0 H0 Z"
          }
          style={{ fill: fillColor }}
        ></path>
      </svg>
    </div>
  );
}
