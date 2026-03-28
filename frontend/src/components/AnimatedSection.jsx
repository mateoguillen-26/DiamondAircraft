import { useInView } from 'react-intersection-observer';

/**
 * Wraps children in a div that animates into view when scrolled to.
 * delay: Tailwind delay class string e.g. "animate-delay-200"
 */
export default function AnimatedSection({ children, className = '', animation = 'animate-fade-up', delay = '', threshold = 0.15 }) {
  const { ref, inView } = useInView({ threshold, triggerOnce: true });

  return (
    <div
      ref={ref}
      className={`transition-all ${className} ${inView ? `${animation} ${delay}` : 'opacity-0'}`}
    >
      {children}
    </div>
  );
}
