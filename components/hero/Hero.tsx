import Image from "next/image";
import { links, person, profile } from "@/lib/data";
import { Icon } from "../Icon";

export function Hero() {
  return <section id="home" className="intro">
    <div className="bio">
      <div className="status"><i/>Open to work <span>·</span> 45-day notice</div>
      <h1>Yogeswar Reddy<br/>Kambagiri<span>.</span></h1>
      <p className="role">Software &amp; AI Engineer</p>
      <p className="summary"><strong>Software Engineer at Wipro</strong> <span>1+ years full-time</span></p>
      <p className="targets">Seeking Python backend and AI engineering roles in Hyderabad, Bengaluru, Noida or remote.</p>
      <div className="proof">
        <span>Wipro · Global banking client</span>
        <span>99%+ schema accuracy in production</span>
        <span>40% less manual invoice review</span>
        <a href={links.leetcode}>720+ LeetCode · 1750+ peak rating ↗</a>
      </div>
      <div className="actions">
        <a className="btn primary" href={links.resume} download="Yogeswar_Reddy_Kambagiri.pdf"><Icon name="download" size={18}/>Resume</a>
        <a className="btn" href="#projects">View projects ↓</a>
        {(["github","linkedin"] as const).map((key,i) =>
          <a key={key} className="social" aria-label={["GitHub","LinkedIn"][i]} href={links[key]} target="_blank" rel="noreferrer"><Icon name={key} size={21}/></a>)}
      </div>
    </div>
    <figure>
      <div className="portrait">
        <Image src="/photo.webp" alt={person.name} width={420} height={420} priority/>
        <svg className="rays" viewBox="0 0 80 80" aria-hidden="true">
          <path d="M10 40Q12 23 20 6M29 49Q45 31 62 22M38 67Q58 60 74 61" stroke="currentColor" fill="none" strokeWidth="6" strokeLinecap="round"/>
        </svg>
        <svg className="loop" viewBox="0 0 145 85" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" aria-hidden="true">
          <path d="M5 70C55 84 91 27 62 27C30 27 63 113 137 9M108 15Q123 13 138 7L135 36"/>
        </svg>
      </div>
      <figcaption><Icon name="pin" size={17}/>{profile.portraitLocation}</figcaption>
    </figure>
  </section>;
}
