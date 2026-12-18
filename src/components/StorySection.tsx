import { CAFE_INFO, STORY_HIGHLIGHTS } from "../content";

export function StorySection() {
  return (
    <section id="story" className="story-section" aria-labelledby="story-heading">
      <div className="story-section__inner">
        <p className="eyebrow">{CAFE_INFO.storyEyebrow}</p>
        <h2 id="story-heading" className="story-section__statement">
          {CAFE_INFO.storyStatement}
        </h2>
        <a href="#menu" className="underline-link">
          View Our Menu
        </a>

        <div className="story-metrics" aria-label="Still Cafe highlights">
          {STORY_HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <div className="story-metric__val">{item.value}</div>
              <div className="story-metric__label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
