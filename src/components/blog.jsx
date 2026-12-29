import React, { useEffect, useState } from "react";
import blogData from "../data/blogData";

const Blog = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);

  useEffect(() => {
    if (!selectedBlog) {
      document.body.style.overflow = "auto";
      return;
    }

    document.body.style.overflow = "hidden";
    document.title = `${selectedBlog.title} | FKode Solution`;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", selectedBlog.description);
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedBlog]);

  const shareArticle = (blog) => {
    const url = `${window.location.origin}/blogs/${blog.slug}`;
    const text = encodeURIComponent(`${blog.title}\n${url}`);
    window.open(
      `https://wa.me/?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="blogs"
      className="relative w-full bg-white text-slate-900 overflow-x-clip"
    >
      {/* HERO / HEADING SECTION — LIGHT BLUE & WHITE "PINNED ARTICLE" STYLE */}
      <div className="relative w-full min-h-[82vh] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#eaf4ff] via-[#dcebff] to-white pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28 text-[#0f2b5c]">
        {/* AMBIENT LIGHT BLUE & WHITE SPOTLIGHT GLOWS */}
        <div className="pointer-events-none absolute top-[-10%] left-[20%] h-[420px] w-[520px] rounded-full bg-white/85 blur-[110px]" />
        <div className="pointer-events-none absolute top-[35%] right-[10%] h-[360px] w-[440px] rounded-full bg-[#3b82f6]/20 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-[12%] left-[12%] h-[280px] w-[360px] rounded-full bg-[#60a5fa]/15 blur-[110px]" />

        {/* TOP EDITORIAL BAR */}
        <div className="relative z-20 w-full px-6 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between gap-4 border-b border-[#0f2b5c]/15 pb-4">
            <div className="flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-[#0f2b5c]">
              <span>FKode Solution</span>
              <span className="text-[#2563eb]">✦</span>
              <span className="text-[#2563eb]">Insights</span>
              <span className="text-[#2563eb]">✦</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#bfdbfe]" />
            </div>
          </div>
        </div>

        {/* MAIN STAGE: GIANT LAYERED TYPOGRAPHY */}
        <div className="relative z-10 w-full flex-1 flex flex-col justify-center px-5 sm:px-10 lg:px-16 my-6 sm:my-8">
          {/* ROW 1: GIANT "PINNED" WORDMARK */}
          <div className="relative w-full flex items-center justify-center">
            <h1
              className="select-none w-full text-center font-black uppercase tracking-[-0.03em] leading-[0.84] bg-gradient-to-b from-[#0f2b5c] via-[#1d4ed8] to-[#93c5fd]/70 bg-clip-text text-transparent drop-shadow-[0_12px_28px_rgba(37,99,235,0.18)]"
              style={{ fontSize: "clamp(64px, 17vw, 240px)" }}
            >
              PINNED
            </h1>

            {/* Cursive Overlay Left: "pinned" */}
            <span
              className="pointer-events-none absolute left-[2%] sm:left-[6%] bottom-[12%] sm:bottom-[18%] font-normal text-white -rotate-6 drop-shadow-[0_3px_12px_rgba(29,78,216,0.55)]"
              style={{
                fontFamily: "'Great Vibes', 'Brush Script MT', cursive",
                fontSize: "clamp(28px, 4.5vw, 68px)",
              }}
            >
              pinned
            </span>

            {/* Top Right Stacked Mini Identity Badges */}
            <div className="hidden lg:flex flex-col gap-3 absolute right-0 top-[14%] z-30">
              <div className="flex items-center gap-2.5 rounded-lg border border-blue-200/80 bg-white/85 backdrop-blur-md px-3 py-2 shadow-[0_8px_24px_rgba(37,99,235,0.12)]">
                <div className="h-9 w-9 rounded-md bg-gradient-to-br from-[#2563eb] to-[#1e3a8a] flex items-center justify-center font-black text-xs text-white">
                  FK
                </div>
                <div className="leading-tight pr-2">
                  <p className="text-xs font-extrabold tracking-wide text-[#0f2b5c]">
                    F.K
                  </p>
                  <p className="text-[9px] uppercase tracking-widest text-[#2563eb] font-semibold">
                    Insights
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-lg border border-blue-200/80 bg-white/85 backdrop-blur-md px-3 py-2 shadow-[0_8px_24px_rgba(37,99,235,0.12)]">
                <div className="h-9 w-9 rounded-md bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] flex items-center justify-center font-black text-xs text-white">
                  27
                </div>
                <div className="leading-tight pr-2">
                  <p className="text-xs font-extrabold tracking-wide text-[#0f2b5c]">
                    2027
                  </p>
                  <p className="text-[9px] uppercase tracking-widest text-[#2563eb] font-semibold">
                    Outlook
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Decorative Sparkle */}
          <svg
            className="pointer-events-none hidden sm:block absolute left-[24%] top-[44%] h-7 w-7 text-[#2563eb] drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 0C12 7 15 10 22 12C15 14 12 17 12 24C12 17 9 14 2 12C9 10 12 7 12 0Z" />
          </svg>

          {/* ROW 2: LEFT QUOTE + RIGHT GIANT "ARTICLE" */}
          <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 items-end gap-8 mt-4 sm:-mt-4 lg:-mt-8">
            {/* LEFT: Editorial Quote & Progress Bar */}
            <div className="lg:col-span-4 pb-2">
              <span className="text-3xl font-serif leading-none text-[#2563eb]">
                “
              </span>
              <p className="mt-1 max-w-xs text-xs sm:text-sm leading-relaxed text-[#0f2b5c]/80 font-medium">
                Explore business insights, digital transformation, technology,
                and smart solutions that help businesses grow in{" "}
                <span className="text-[#1d4ed8] italic font-bold">
                  2027 and beyond.
                </span>
              </p>

              {/* Pill Category + Clean Blue Progress Bar */}
              <div className="mt-6 max-w-[230px]">
                <p className="text-center text-xs font-serif italic tracking-wider text-[#1d4ed8] font-semibold mb-2">
                  Strategy & Growth
                </p>
                <div className="h-3.5 w-full rounded-full border border-blue-200 bg-white/95 p-0.5 shadow-[0_4px_14px_rgba(37,99,235,0.18)]">
                  <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#60a5fa] via-[#2563eb] to-[#1e40af]" />
                </div>
              </div>
            </div>

            {/* RIGHT: GIANT "ARTICLE" + CURSIVE "article" OVERLAY */}
            <div className="lg:col-span-8 relative flex flex-col items-end justify-end">
              <span
                className="pointer-events-none self-end mr-2 sm:mr-6 -mb-5 sm:-mb-9 lg:-mb-12 relative z-20 font-normal text-white drop-shadow-[0_3px_12px_rgba(29,78,216,0.65)]"
                style={{
                  fontFamily: "'Great Vibes', 'Brush Script MT', cursive",
                  fontSize: "clamp(34px, 5.5vw, 84px)",
                }}
              >
                article
              </span>

              <h2
                className="select-none w-full text-right font-black uppercase tracking-[-0.04em] leading-[0.84] bg-gradient-to-b from-[#1d4ed8] via-[#3b82f6]/85 to-[#bfdbfe]/60 bg-clip-text text-transparent"
                style={{ fontSize: "clamp(58px, 14.5vw, 210px)" }}
              >
                ARTICLE
              </h2>
            </div>
          </div>
        </div>

        {/* BOTTOM EDITORIAL FOOTER STRIP */}
        <div className="relative z-20 w-full px-6 sm:px-10 lg:px-16 pt-5 border-t border-[#0f2b5c]/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#0f2b5c]/80">
              <span className="text-[#2563eb]">✦</span>
              <span>FKode Solution</span>
              <span className="text-[#0f2b5c]/25">|</span>
              <span className="text-[#2563eb]">Business Growth</span>
              <span className="text-[#2563eb]">✦</span>
            </div>

            <a
              href="#blog-list"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#1d4ed8] hover:text-[#0f2b5c] transition"
            >
              <span>Explore Articles</span>
              <span className="animate-bounce">↓</span>
            </a>
          </div>
        </div>

        {/* SEAMLESS BOTTOM FADE CONNECTOR TO BLOG LIST */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/80 to-transparent" />
      </div>

      {/* BLOG LIST — SEAMLESSLY CONNECTED */}
      <div
        id="blog-list"
        className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 -mt-6 pt-8 pb-16 md:pt-10 md:pb-24"
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 md:mb-12">
          <div>
            <span className="text-blue-600 font-bold text-xs tracking-[0.22em] uppercase">
              Our Latest Articles
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-2.5 text-slate-900">
              Explore Our Blogs
            </h2>
          </div>

          <p className="text-slate-500 text-sm md:text-base">
            Knowledge today. Better business tomorrow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {blogData.map((blog) => (
            <article
              key={blog.id}
              onClick={() => setSelectedBlog(blog)}
              className="group flex flex-col border border-slate-200 rounded-xl overflow-hidden bg-white cursor-pointer hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-200/60 transition-all duration-500"
            >
              {/* RESPONSIVE IMAGE BOX */}
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-slate-100 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />

                <span className="absolute bottom-3.5 left-3.5 sm:bottom-5 sm:left-5 bg-white/95 backdrop-blur-sm text-blue-600 text-[11px] sm:text-xs font-bold px-3.5 py-1.5 rounded-md shadow-sm">
                  {blog.category}
                </span>
              </div>

              {/* CONTENT */}
              <div className="flex flex-1 flex-col p-5 sm:p-7 md:p-8">
                <span className="text-blue-600 text-[11px] font-bold tracking-[0.18em] uppercase">
                  Article {String(blog.id).padStart(2, "0")}
                </span>

                <h3 className="text-lg sm:text-xl md:text-2xl font-bold leading-snug mt-3 text-slate-900 group-hover:text-blue-600 transition-colors">
                  {blog.title}
                </h3>

                <p className="text-slate-500 text-sm leading-7 mt-3 line-clamp-3">
                  {blog.description}
                </p>

                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedBlog(blog);
                    }}
                    className="inline-flex items-center gap-2.5 text-blue-600 font-bold text-sm group-hover:gap-4 transition-all cursor-pointer"
                  >
                    Read Article
                    <span className="text-lg leading-none">↗</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CTA SECTION */}
      <div className="bg-[#10233F] text-white text-center px-5 py-16 md:py-24">
        <span className="text-blue-300 text-xs font-bold tracking-[0.22em] uppercase">
          Let's Build Something Better
        </span>

        <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold leading-tight mt-5">
          Ready to Take Your
          <span className="block">Business to the Next Level?</span>
        </h2>

        <p className="max-w-xl mx-auto mt-5 text-slate-300 text-sm md:text-base leading-7 sm:leading-8">
          From websites to software and complete business solutions, FKode
          Solution helps turn your vision into reality.
        </p>

        <a
          href="mailto:fkode.careers@gmail.com"
          className="inline-block mt-8 px-7 py-3.5 sm:px-8 sm:py-4 bg-blue-600 hover:bg-blue-700 rounded-md text-white font-bold text-sm transition"
        >
          Contact FKode Solution ↗
        </a>
      </div>

      {/* FULL ARTICLE MODAL */}
      {selectedBlog && (
        <div
          className="fixed inset-0 z-[9999] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-0 md:p-5"
          onClick={() => setSelectedBlog(null)}
        >
          <div
            className="relative bg-white w-full max-w-5xl h-full md:h-[92vh] overflow-y-auto rounded-none md:rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* FLOATING CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setSelectedBlog(null)}
              aria-label="Close article"
              className="fixed md:sticky top-4 right-4 md:float-right md:mr-4 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/95 text-slate-900 text-2xl sm:text-3xl flex items-center justify-center shadow-lg border border-slate-200 hover:bg-slate-100 transition cursor-pointer"
            >
              ×
            </button>

            {/* EXACT-FIT IMAGE BOX (BOX HUGS IMAGE, NO EXTRA SPACE) */}
            <div className="w-full bg-white flex items-center justify-center overflow-hidden">
              <img
                src={selectedBlog.image}
                alt={selectedBlog.title}
                className="w-full h-auto max-h-[75vh] object-contain block"
              />
            </div>

            {/* ARTICLE BODY */}
            <div className="max-w-3xl mx-auto px-5 sm:px-8 py-10 md:py-14">
              <span className="text-blue-600 font-bold text-xs tracking-[0.18em] uppercase">
                {selectedBlog.category} · 2027
              </span>

              <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold leading-tight mt-4 text-slate-900">
                {selectedBlog.title}
              </h1>

              <p className="text-slate-500 leading-7 sm:leading-8 mt-5 text-sm sm:text-base">
                {selectedBlog.description}
              </p>

              <div className="h-px bg-slate-200 my-8 sm:my-10" />

              {selectedBlog.sections.map((section, index) => (
                <section key={index} className="mb-8 sm:mb-10">
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold leading-snug mb-4 text-slate-900">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-slate-600 text-sm md:text-base leading-7 sm:leading-8 mb-4"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}

              {/* CONCLUSION */}
              <div className="border-t border-slate-200 pt-8">
                <h2 className="text-xl sm:text-2xl font-bold mb-4 text-slate-900">
                  Final Thoughts
                </h2>
                <p className="text-slate-600 leading-7 sm:leading-8 text-sm md:text-base">
                  {selectedBlog.conclusion}
                </p>
              </div>

              {/* ARTICLE CTA */}
              <div className="mt-10 sm:mt-12 p-6 sm:p-8 md:p-10 bg-blue-50 border-l-4 border-blue-600 rounded-r-lg">
                <span className="text-blue-600 text-xs font-bold tracking-[0.18em] uppercase">
                  Grow With FKode Solution
                </span>

                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold mt-3 text-slate-900">
                  Let's Build Your Business Future.
                </h2>

                <p className="text-slate-600 text-sm leading-7 sm:leading-8 mt-3">
                  {selectedBlog.cta}
                </p>

                <a
                  href="mailto:fkode.careers@gmail.com"
                  className="inline-block mt-6 px-6 py-3.5 sm:px-7 sm:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-bold text-sm transition"
                >
                  Get In Touch ↗
                </a>
              </div>

              {/* SHARE */}
              <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <span className="font-bold text-sm text-slate-900">
                  Share this article
                </span>

                <button
                  type="button"
                  onClick={() => shareArticle(selectedBlog)}
                  className="text-green-600 font-bold text-sm hover:underline cursor-pointer"
                >
                  Share on WhatsApp ↗
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Blog;