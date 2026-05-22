import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Facebook,
  Grid3X3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Search,
  Send,
  ShieldCheck,
  Twitter,
} from "lucide-react";
import "./styles.css";

const baseUrl = import.meta.env.BASE_URL;

const assets = {
  logo: `${baseUrl}velofitech-logo.jpg`,
  hero: `${baseUrl}assets/hero-traffic-data-analytics.png`,
  intro: `${baseUrl}assets/intro-traffic-data-analytics.jpg`,
  analytics: `${baseUrl}assets/service-analytics.jpg`,
  collection: `${baseUrl}assets/service-collection.jpg`,
  engineering: `${baseUrl}assets/service-engineering.jpg`,
  safety: `${baseUrl}assets/road-safety.jpg`,
  storyOne: `${baseUrl}assets/story-first-job.jpg`,
  storyTwo: `${baseUrl}assets/story-analytics.jpg`,
  storyThree: `${baseUrl}assets/story-road-safety.jpg`,
};

const navItems = ["Solutions", "Products", "Services", "Company"];

const navLinks = {
  Solutions: "#overview",
  Products: "#similar-services",
  Services: "#services",
  Company: "#footer",
};

const externalLinks = {
  careers: "https://www.datacorp.tech/careers/",
  partner: "https://www.datacorp.tech/partner/",
  contact: "#contact",
  facebook: "https://www.facebook.com/datacorptraffic/",
  twitter: "https://twitter.com/datacorptraffic",
  linkedin: "https://in.linkedin.com/company/datacorp-traffic",
  map: "https://maps.app.goo.gl/",
  search: "https://www.google.com/search?q=traffic+data+analytics",
  caseStudies: "https://www.datacorp.tech/case-studies/",
};

const differentiators = [
  "Global teams with regional transport-data knowledge",
  "Hybrid workflow combining AI review and specialist analysts",
  "TrafficLenz reporting for dashboards, sharing, and traceable delivery",
  "Complete data support from capture through validation and reporting",
];

const serviceItems = [
  ["Traffic Turning Counts", "Lane-by-lane turning counts for simple junctions, roundabouts, gyratories, and complex camera layouts."],
  ["Traffic Queue Length Analysis", "Queue profiles, delay patterns, and movement-level observations for junction performance reviews."],
  ["Mid Block Traffic Survey", "Volume, class, speed, and peak period reporting for roads, corridors, and strategic network planning."],
  ["Taxi Rank Monitoring", "Arrival, departure, dwell, queue position, and passenger activity monitoring for busy ranks."],
  ["NMU Counts", "Pedestrian, cycle, wheelchair, equestrian, school-user, and crossing movement counts with desire-line insight."],
  ["Traffic Conflict Studies", "Conflict observations between vehicles and vulnerable users for safety-led improvement work."],
  ["Origin Destination Survey", "ANPR, Bluetooth, video, manual, or interview-based studies to understand travel paths and trip patterns."],
  ["Journey Time Analysis", "Route timing using ANPR or video sources to expose reliability, delays, and corridor performance."],
  ["Road Servicing Activity", "Delivery vehicle entry, exit, parking behavior, destination, and activity classification."],
  ["Parking Survey", "Car park accumulation, bay use, in-out movement, beat survey digitization, and occupancy reporting."],
  ["ATC Reporting", "Tube and counter reports focused on speed, volume, class, direction, and client-specific summaries."],
  ["Illegal Movements", "Long-period CCTV reviews for banned turns, violations, and unusual traffic behavior."],
  ["Railway Level Crossing", "Queueing, dwell, interaction, and operational observations around level crossings."],
  ["Train Station Survey", "Boarding, alighting, platform activity, drop-off, taxi, shuttle, and waiting-time data."],
  ["Bus Station Surveys", "Arrival, departure, boarding, alighting, route, dwell, age, and gender-count observations."],
  ["Public Transport Research", "Passenger use patterns, running times, dwell times, loadings, and service performance reports."],
  ["Saturation and DOS", "Signal junction saturation flow and degree-of-saturation extraction for modelling teams."],
  ["GIS Mapping", "Spatial mapping of survey sites, movements, data layers, access points, and observed activity."],
];

const similarServices = [
  ["Engineering", assets.engineering, "https://www.datacorp.tech/services/engineering/"],
  ["Road Safety", assets.safety, "https://www.datacorp.tech/services/road-safety/"],
  ["Traffic Data Collection", assets.collection, "https://www.datacorp.tech/services/data/traffic-data-collection/"],
  ["Traffic Data Analytics", assets.analytics, "https://www.datacorp.tech/services/data/traffic-data-analytics/"],
];

const stats = [
  ["12+", "Years of Experience"],
  ["5000+", "Successful Projects in the last 5 years"],
  ["350+", "Highly Skilled Staff"],
  ["24", "Awesome Locations"],
  ["18", "Countries Active"],
];

const stories = [
  ["Ladysmith - Traffic Survey Case Study", "July 14, 2024", assets.storyOne, "https://www.datacorp.tech/case-studies/"],
  ["Annual Traffic Counts Case Study", "July 14, 2024", assets.storyTwo, "https://www.datacorp.tech/case-studies/"],
  ["Enforcement Case Study", "July 13, 2024", assets.storyThree, "https://www.datacorp.tech/case-studies/"],
];

const insights = [
  ["10 Golden years of DataCorp !!!", "https://www.datacorp.tech/news-events/"],
  ["Need for Quality Traffic Surveys across India", "https://www.datacorp.tech/news-events/"],
  ["Planning Smarter Cities through Accurate Data", "https://www.datacorp.tech/news-events/"],
  ["Traffic Infra Tech Expo 2025", "https://www.datacorp.tech/news-events/"],
  ["Datacorp at Intertraffic Americas 2025", "https://www.datacorp.tech/news-events/"],
  ["Datacorp at ITS Atlanta", "https://www.datacorp.tech/news-events/"],
];

const companyLinks = [
  ["About Us", "https://www.datacorp.tech/about-us/"],
  ["History", "https://www.datacorp.tech/history/"],
  ["Leadership", "https://www.datacorp.tech/leadership/"],
  ["Our Team", "https://www.datacorp.tech/our-team/"],
];

const resourceLinks = [
  ["Careers", externalLinks.careers],
  ["Case Studies", externalLinks.caseStudies],
  ["Testimonials", "https://www.datacorp.tech/testimonials/"],
  ["News & Events", "https://www.datacorp.tech/news-events/"],
];

function Button({ children, dark = false, href = "#contact" }) {
  return (
    <a className={dark ? "btn btn-dark" : "btn"} href={href}>
      {children}
      <ArrowRight size={17} />
    </a>
  );
}

function Header() {
  return (
    <header className="site-header" id="top">
      <a className="brand" href="#top">
        <img src={assets.logo} alt="VelofiTech" />
      </a>
      <nav aria-label="Main navigation">
        {navItems.map((item) => (
          <a href={navLinks[item]} key={item}>
            {item}
            <ChevronDown size={14} />
          </a>
        ))}
        <a href={externalLinks.careers}>Careers</a>
        <a href={externalLinks.partner}>Partner</a>
        <a href={externalLinks.contact}>Contact</a>
      </nav>
      <div className="header-actions">
        <a className="icon-btn" href="#services" aria-label="Open services">
          <Grid3X3 size={22} />
        </a>
        <a className="icon-btn" href={externalLinks.search} aria-label="Search">
          <Search size={24} />
        </a>
        <a className="mobile-menu" href="#services" aria-label="Menu">
          <Menu size={24} />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(4,7,13,.78), rgba(4,7,13,.2)), url(${assets.hero})` }}>
      <div className="social-rail">
        <a href={externalLinks.facebook} aria-label="Facebook"><Facebook size={16} /></a>
        <a href={externalLinks.twitter} aria-label="Twitter"><Twitter size={15} /></a>
        <a href={externalLinks.linkedin} aria-label="LinkedIn"><Linkedin size={15} /></a>
      </div>
      <div className="hero-content">
        <p>Services - Data</p>
        <h1>Traffic Data Analytics</h1>
      </div>
      <div className="scroll-cue">
        <ArrowDown size={34} />
        <span>Scroll Down</span>
      </div>
    </section>
  );
}

function Overview() {
  return (
    <section className="section overview" id="overview">
      <div className="section-copy">
        <span className="pill">Overview</span>
        <h2>Unlocking the Power of Traffic Data</h2>
        <p>
          Traffic data helps cities and transport teams improve capacity, reduce congestion, and make safer decisions. With timely insight, infrastructure planning becomes more responsive and easier to defend.
        </p>
        <ol className="numbered">
          <li><strong>Informed decisions</strong> for policy, budgets, and operational priorities.</li>
          <li><strong>Proactive planning</strong> that anticipates future demand across networks.</li>
          <li><strong>Real-time response</strong> for congestion, safety, and service quality.</li>
        </ol>
        <Button>Contact Us</Button>
      </div>
      <div className="image-stack">
        <img src={assets.intro} alt="Road network surrounded by green fields" />
        <div className="floating-card">
          <BarChart3 size={28} />
          <span>Validated traffic insight</span>
        </div>
      </div>
    </section>
  );
}

function Difference() {
  return (
    <section className="difference" id="solutions">
      <div className="section-copy">
        <span className="pill">How are we Different?</span>
        <h2>AI-assisted analysis with human transport expertise.</h2>
      </div>
      <div className="difference-grid">
        {differentiators.map((item) => (
          <article key={item}>
            <Check size={22} />
            <p>{item}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section services" id="services">
      <div className="services-heading">
        <span className="pill">Traffic Data Analytics</span>
        <h2>Specialized traffic and transportation data analysis services.</h2>
      </div>
      <div className="service-list">
        {serviceItems.map(([title, copy], index) => (
          <article className="service-row" key={title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
            <ArrowRight size={22} />
          </article>
        ))}
      </div>
    </section>
  );
}

function Similar() {
  return (
    <section className="similar" id="similar-services">
      <div className="section-title">
        <span className="pill">Similar Services</span>
        <h2>Additional Datacorp offerings</h2>
      </div>
      <div className="cards">
        {similarServices.map(([title, image, href]) => (
          <a className="service-card" href={href} key={title}>
            <img src={image} alt={title} />
            <div>
              <small>services</small>
              <h3>{title}</h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats">
      {stats.map(([value, label]) => (
        <div key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}

function Stories() {
  return (
    <section className="section stories">
      <div className="section-title">
        <span className="pill">Success Stories</span>
        <h2>Driving Impact with Real-World Results.</h2>
      </div>
      <div className="story-grid">
        {stories.map(([title, date, image, href]) => (
          <a className="story-card" href={href} key={title}>
            <img src={image} alt={title} />
            <h3>{title}</h3>
            <time>{date}</time>
          </a>
        ))}
      </div>
      <Button dark href={externalLinks.caseStudies}>See all Case Studies</Button>
    </section>
  );
}

function Cta() {
  return (
    <section className="cta" style={{ "--cta-image": `url(${assets.storyTwo})` }}>
      <div>
        <h2>Transforming Roads for a Safer, Smarter Future.</h2>
        <p>AI-powered traffic analytics can turn raw movement data into practical action for safer, more efficient transport networks.</p>
      </div>
      <Button href="#contact">Contact Us</Button>
    </section>
  );
}

function Insights() {
  return (
    <section className="insights">
      <div className="section-title">
        <span className="pill">Insights & Updates</span>
        <h2>Decoding Traffic, Technology & Transformation</h2>
      </div>
      <div className="insight-list">
        {insights.map(([item, href]) => (
          <a href={href} key={item}>
            <span>News | Blogs</span>
            <strong>{item}</strong>
            <ArrowRight size={18} />
          </a>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div>
        <span className="pill">Get in Touch</span>
        <h2>Tell us about your traffic data requirement.</h2>
        <p>Share the project scope and a Datacorp-style team will help shape the right monitoring, analysis, and reporting workflow.</p>
      </div>
      <form action="mailto:contact@velofitech.com" method="post" encType="text/plain">
        <input placeholder="Name" />
        <input placeholder="Work Email Address" />
        <input placeholder="Phone Number" />
        <input placeholder="Company / Organisation" />
        <button type="submit">
          Send Message
          <Send size={16} />
        </button>
        <small>By clicking "Send Message" I agree to Datacorp's Privacy Policy.</small>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer id="footer">
      <div className="footer-cta">
        <h2>DataCorp's traffic solutions are designed to create safer and smarter roads.</h2>
        <Button href="#contact">Contact Us</Button>
      </div>
      <div className="footer-grid">
        <div>
          <img src={assets.logo} alt="VelofiTech" />
          <p>Cutting-edge transport technology, survey operations, and traffic analytics for smarter road networks.</p>
        </div>
        <div>
          <h3>Company</h3>
          {companyLinks.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
        </div>
        <div>
          <h3>Resources</h3>
          {resourceLinks.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
        </div>
        <div>
          <h3>Keep in touch</h3>
          <p>Sign up for email updates and Datacorp news.</p>
          <div className="newsletter">
            <Mail size={17} />
            <a href="mailto:contact@velofitech.com">Email address</a>
          </div>
          <div className="socials">
            <a href={externalLinks.facebook} aria-label="Facebook"><Facebook size={17} /></a>
            <a href={externalLinks.twitter} aria-label="Twitter"><Twitter size={17} /></a>
            <a href={externalLinks.linkedin} aria-label="LinkedIn"><Linkedin size={17} /></a>
            <a href={externalLinks.map} aria-label="Map"><MapPin size={17} /></a>
          </div>
        </div>
      </div>
      <div className="copyright">
        <ShieldCheck size={17} />
        Copyright © 2026 Datacorp Traffic Private Limited. All Rights Reserved.
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Overview />
        <Difference />
        <Services />
        <Similar />
        <Stats />
        <Stories />
        <Cta />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
