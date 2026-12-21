(() => {
  const b = document.querySelector("[data-menu]"),
    n = document.querySelector("[data-nav]");
  if (b && n)
    b.addEventListener("click", () => {
      n.classList.toggle("open");
      b.setAttribute("aria-expanded", n.classList.contains("open"));
    });
  document
    .querySelectorAll("[data-year]")
    .forEach((x) => (x.textContent = new Date().getFullYear()));
  const f = document.querySelector("[data-form]");
  if (f)
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(f),
        s = encodeURIComponent(
          "Structural consultancy enquiry — " + d.get("project"),
        ),
        m = encodeURIComponent(
          `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone")}\nProject: ${d.get("project")}\nMessage: ${d.get("message")}`,
        );
      location.href = `mailto:raisers.mahboob@gmail.com?subject=${s}&body=${m}`;
    });
  if ("IntersectionObserver" in window) {
    const o = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("shown");
            o.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((x) => o.observe(x));
  } else
    document
      .querySelectorAll(".reveal")
      .forEach((x) => x.classList.add("shown"));
})();
