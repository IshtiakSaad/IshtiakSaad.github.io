import { useState, useEffect, useRef } from "react";

export default function useInView(opts = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { 
        setVisible(true); 
        obs.disconnect(); 
      }
    }, { threshold: opts.threshold ?? 0.12, ...opts });
    obs.observe(el);
    return () => obs.disconnect();
  }, [opts]);

  return [ref, visible];
}
