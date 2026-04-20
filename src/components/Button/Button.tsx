import type { ReactNode } from "react";

interface ButtonProps {
  disabled?: boolean;
  style?: React.CSSProperties;
  onBtnClick?: () => void;
  children: ReactNode;
  type?: "submit" | "reset" | "button" | undefined;
}

function Button({ disabled, style, type, children, onBtnClick }: ButtonProps) {
  return (
    <button
      className="bg-[#F3BE7A] w-25 h-10 rounded-lg font-semibold font-sans overflow-hidden hover:cursor-pointer"
      disabled={disabled}
      style={style}
      onClick={onBtnClick}
      type={type}
    >
      {children}
    </button>
  );
}

export default Button;
