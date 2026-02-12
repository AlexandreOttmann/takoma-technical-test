interface AnimatedLinkProps {
  children: React.ReactNode;
  href: string;
  className?: string;
}

const AnimatedLink = ({ children, href, className = '' }: AnimatedLinkProps) => {
  return (
    <a
      href={href}
      className={`relative inline-block text-gray-700 transition-colors group ${className}`}
    >
      {/* Animated green background from bottom - half height of text */}
      <span className="absolute bottom-0 left-0 right-0 h-0 bg-primary transition-all duration-500 ease-out group-hover:h-[40%] z-0"/>
      
      {/* Text content */}
      <span className="relative z-10">
        {children}
      </span>
    </a>
  );
};

export default AnimatedLink;
