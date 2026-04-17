"use client";
import LinkBtn from "../ui/LinkBtn";

const WidgetBlog = () => {
  const scrollToBuildChart = () => {
    const buildChartSection = document.querySelector("#build-chart");
    if (buildChartSection) {
      const yOffset = -20;
      const y =
        buildChartSection.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };
  return (
    <section className="flex flex-col h-full gap-6 md:row-span-2 md:col-span-2 2xl:col-span-1">
      <img
        className="mx-auto"
        src="/test.png"
        alt=""
      />
      <div>
        {/* <p className="mb-1 text-sm">2024-06-12 16:37, Wednesday</p> */}
        <h1 className="mb-2 text-2xl font-metana">What is Astrologer?</h1>
        <p className="mb-3 flex flex-col gap-4 text-lg">
          <span>
            Astrologer is for those who feel there’s more beneath the surface.
            It is your guide on a journey of self-discovery.
          </span>
          <span>
            Explore your personality, emotions, and life path through astrology.
          </span>
        </p>

        <LinkBtn
          href="#build-chart"
          text="Try it"
          onClick={() => scrollToBuildChart()}
        />
      </div>
    </section>
  );
};

export default WidgetBlog;
