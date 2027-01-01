import Image from "next/image";
import { site } from "@content/site";
import { Field } from "@/components/prose/Field";
import { Engraving } from "./Engraving";
import { Fillet } from "./Fillet";
import { withBase } from "@/lib/path";

// The last word is set in italic, like the rest of the site's display type.
function Name() {
  const words = site.name.split(" ");

  return (
    <h1 className="name">
      <span className="sr-only">{site.name}</span>
      {words.map((word, wordIndex) => {
        const letters = word.split("").map((letter, index) => (
          <span key={index} className="letter">{letter}</span>
        ));
        return (
          <span key={word} aria-hidden="true">
            <span className="word">{wordIndex === words.length - 1 ? <i>{letters}</i> : letters}</span>{" "}
          </span>
        );
      })}
    </h1>
  );
}

export function Cover() {
  return (
    <section aria-label="Introduction" className="cover surface-burgundy">
      <Engraving />
      <Fillet />
      <div className="frame hero">
        <div className="hero-head">
          <p className="hero-kicker data hero-fade">{site.headline.join(" · ")}</p>
          <Name />
        </div>

        <div className="niche">
          <div className="hero-portrait">
            <Image
              src={withBase(site.portrait.src)}
              alt={site.portrait.alt}
              width={site.portrait.width}
              height={site.portrait.height}
              sizes="(min-width: 54rem) 18rem, 14rem"
              priority
            />
          </div>
        </div>

        <div className="hero-body">
          <p className="hero-lede hero-fade">
            {site.intro} <em>{site.aside}</em>
          </p>
          <p className="hero-open data hero-fade">{site.openTo}</p>
          <p className="hero-links data hero-fade">
            <a href="#work">Read the work</a>
            <a href="#contact">Get in touch</a>
            <Field value={site.resume} />
          </p>
        </div>
      </div>
    </section>
  );
}
