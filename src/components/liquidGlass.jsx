import LiquidGlassModule from "liquid-glass-react";
import "./liquidGlass.css";

const LiquidGlass = LiquidGlassModule.default ?? LiquidGlassModule;

export default function LiquidGlassWrapper({
  children,
  className = "intro-glass",
  padding = "clamp(20px, 4vw, 48px)",
  cornerRadius = 36,
}) {
  return (
    <div className={`glass-shell ${className}`}>
      <LiquidGlass
        className="liquid-surface"
        style={{ position: "relative", top: "0", left: "0" }}
        padding={padding}
        cornerRadius={cornerRadius}
        elasticity={0}
        blurAmount={2}
        overLight
      >
        {children}
      </LiquidGlass>
    </div>
  );
}
