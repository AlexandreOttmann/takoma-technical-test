

interface AnimatedButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const AnimatedButton = ({ children, href, onClick, className = '' }: AnimatedButtonProps) => {
  const baseClasses = "px-10 py-2 bg-gray-800 text-white rounded-full relative overflow-hidden inline-block";
  
  const Component = href ? 'a' : 'button';
  
  return (
    <Component
      href={href}
      onClick={onClick}
      className={`${baseClasses} ${className} group`}
    >
      {/* Animated background from bottom - half height of text */}
      <span className="absolute bottom-0 left-0 right-0 h-0 bg-primary transition-all duration-500 ease-out group-hover:h-[100%] z-0" />
      
      {/* Text content */}
      <span className="relative z-10">
        {children}
      </span>
    </Component>
  );
};

export default AnimatedButton;
