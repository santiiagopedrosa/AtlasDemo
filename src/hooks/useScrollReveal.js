function useScrollReveal() {
  React.useEffect(() => {
    const t = setTimeout(() => {
      if (typeof IntersectionObserver === "undefined") return;
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); });
      }, { threshold: 0.12 });
      document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    }, 60);
    return () => clearTimeout(t);
  }, []);
}
