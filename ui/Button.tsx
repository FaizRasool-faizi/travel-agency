"use client";

type ButtonProps = {
  text: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
};

export default function Button({
  text,
  onClick,
  variant = "primary",
}: ButtonProps) {
  const baseStyle =
    `
    relative
    inline-flex
    items-center
    justify-center
    px-6 py-2
    rounded-lg
    font-semibold
    transition-all
    duration-300
    cursor-pointer
    overflow-hidden
    `;

  const variants = {
    primary: `
      bg-yellow-400
      text-black
      hover:bg-yellow-300
      shadow-[0_0_0_rgba(0,0,0,0)]
      hover:shadow-[0_0_25px_rgba(250,204,21,0.9)]
    `,
    secondary: `
      bg-transparent
      text-yellow-400
      border border-yellow-400/50
      hover:bg-yellow-400/10
      hover:shadow-[0_0_20px_rgba(250,204,21,0.6)]
    `,
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]}`}
    >
      {/* ✨ NEON GLOW LAYER */}
      <span
        className="
          pointer-events-none
          absolute inset-0
          opacity-0
          hover:opacity-100
          transition duration-300
          bg-gradient-to-r
          from-yellow-400/30
          via-orange-400/30
          to-pink-500/30
          blur-xl
        "
      />

      {/* TEXT */}
      <span className="relative z-10">
        {text}
      </span>
    </button>
  );
}
