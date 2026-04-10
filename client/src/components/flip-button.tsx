import { useState } from "react";

interface FlipButtonProps {
  onClick?: () => void;
  className?: string;
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
}

export default function FlipButton({ onClick, className = "", size = "medium", fullWidth = false }: FlipButtonProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const handleMouseEnter = () => setIsFlipped(true);
  const handleMouseLeave = () => {
    setIsFlipped(false);
    setIsClicked(false);
  };

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 600);
    onClick?.();
  };

  const sizeStyles = {
    small: {
      height: "48px",
      fontSize: "14px",
      gearSize: "24px",
      dotSize: "6px",
      padding: "0 48px",
      borderRadius: "24px",
    },
    medium: {
      height: "56px",
      fontSize: "16px",
      gearSize: "32px",
      dotSize: "8px",
      padding: "0 64px",
      borderRadius: "28px",
    },
    large: {
      height: "64px",
      fontSize: "18px",
      gearSize: "40px",
      dotSize: "10px",
      padding: "0 80px",
      borderRadius: "32px",
    },
  };

  const styles = sizeStyles[size];

  return (
    <>
      <style>{`
        @keyframes rotate-gear {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
      <div
        className={className}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        style={{ 
          perspective: "1000px", 
          display: fullWidth ? "block" : "inline-block",
          width: fullWidth ? "100%" : "auto",
          cursor: "pointer",
        }}
        data-testid="button-lets-talk-flip"
      >
        <div
          style={{
            position: "relative",
            height: styles.height,
            width: fullWidth ? "100%" : "auto",
            transformStyle: "preserve-3d",
            transition: "transform 0.25s ease-out",
            transform: isFlipped ? "rotateX(180deg)" : "rotateX(0deg)",
          }}
        >
          <div
            style={{
              backfaceVisibility: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              width: fullWidth ? "100%" : "auto",
              borderRadius: styles.borderRadius,
              background: isClicked && !isFlipped
                ? "linear-gradient(135deg, #cc3333 0%, #8b2222 100%)"
                : "linear-gradient(135deg, #ff5555 0%, #ff3333 100%)",
              boxShadow: isClicked && !isFlipped
                ? "0 15px 50px rgba(139, 34, 34, 0.5)"
                : "0 10px 30px rgba(255, 51, 51, 0.3)",
              transition: "all 0.075s ease",
              padding: styles.padding,
            }}
          >
            <span
              style={{
                fontSize: styles.fontSize,
                fontWeight: 600,
                color: "#fff",
                letterSpacing: "0.05em",
                textTransform: "lowercase",
                whiteSpace: "nowrap",
              }}
            >
              let's talk
            </span>
          </div>

          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backfaceVisibility: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              borderRadius: styles.borderRadius,
              background: "rgba(255, 255, 255, 0.9)",
              border: isClicked && isFlipped ? "3px solid #cc3333" : "3px solid #ff3333",
              boxShadow: isClicked && isFlipped
                ? "0 15px 50px rgba(139, 34, 34, 0.3)"
                : "0 10px 30px rgba(255, 51, 51, 0.2)",
              transform: "rotateX(180deg)",
              transition: "all 0.075s ease",
            }}
          >
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg
                style={{
                  width: styles.gearSize,
                  height: styles.gearSize,
                  animation: isFlipped ? "rotate-gear 3s linear infinite" : "none",
                }}
                viewBox="0 0 100 100"
                fill="none"
                stroke={isClicked && isFlipped ? "#cc3333" : "#ff3333"}
                strokeWidth="4"
              >
                <circle cx="50" cy="50" r="28" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
                  const rad = (angle * Math.PI) / 180;
                  const x1 = 50 + 28 * Math.cos(rad);
                  const y1 = 50 + 28 * Math.sin(rad);
                  const x2 = 50 + 40 * Math.cos(rad);
                  const y2 = 50 + 40 * Math.sin(rad);
                  return (
                    <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} strokeLinecap="round" />
                  );
                })}
              </svg>
              <div
                style={{
                  position: "absolute",
                  width: styles.dotSize,
                  height: styles.dotSize,
                  background: isClicked && isFlipped ? "#cc3333" : "#ff3333",
                  borderRadius: "50%",
                  boxShadow: isClicked && isFlipped
                    ? "0 0 12px rgba(204, 51, 51, 0.6)"
                    : "0 0 12px rgba(255, 51, 51, 0.6)",
                  animation: isFlipped ? "pulse-dot 0.8s ease-in-out infinite" : "none",
                }}
              />
            </div>

            <span
              style={{
                fontSize: styles.fontSize,
                fontWeight: 600,
                color: isClicked && isFlipped ? "#cc3333" : "#ff3333",
                letterSpacing: "0.05em",
                textTransform: "lowercase",
                transition: "color 0.075s ease",
                whiteSpace: "nowrap",
              }}
            >
              on air
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
