function CustomCursor() {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const c = ref.current;
    if (!c || "ontouchstart" in window) { if (c) c.style.display = "none"; return; }
    let mx = 0, my = 0, cx = 0, cy = 0, active = true, rafId;
    const move = (e) => { mx = e.clientX; my = e.clientY; };
    const anim = () => {
      if (!active) return;
      cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
      c.style.left = cx + "px"; c.style.top = cy + "px";
      rafId = requestAnimationFrame(anim);
    };
    const enter = () => { c.style.width = "32px"; c.style.height = "32px"; c.style.background = "var(--cream)"; };
    const leave = () => { c.style.width = "10px"; c.style.height = "10px"; c.style.background = "var(--coral)"; };
    document.addEventListener("mousemove", move);
    anim();
    const tid = setTimeout(() => {
      document.querySelectorAll("a,button,.btn,.menu-item").forEach((el) => {
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
      });
    }, 300);
    return () => {
      active = false;
      document.removeEventListener("mousemove", move);
      cancelAnimationFrame(rafId);
      clearTimeout(tid);
    };
  }, []);
  return <div className="cursor-dot" ref={ref} />;
}
