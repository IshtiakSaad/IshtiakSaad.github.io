import useInView from "../hooks/useInView";

export default function Fade({ children, delay = 0, y = 20, style: extraStyle = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "none" : `translateY(${y}px)`,
      transition: `opacity 0.65s ${delay}ms cubic-bezier(.16,1,.3,1), transform 0.65s ${delay}ms cubic-bezier(.16,1,.3,1)`,
      ...extraStyle,
    }}>
      {children}
    </div>
  );
}
