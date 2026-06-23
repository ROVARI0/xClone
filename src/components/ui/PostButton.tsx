interface PostButtonProps {
  title: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export default function PostButton({
  title,
  onClick,
  disabled,
  className,
}: PostButtonProps) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`bg-white text-black border-2 border-black font-bold px-4 py-2 shadow-[4px_4px_0px_0px_black] transition 
        ${disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-black hover:text-white"} 
        ${className ?? ""}`}
    >
      {title}
    </button>
  );
}
