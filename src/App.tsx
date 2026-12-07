import { useEffect, useState, type FormEvent } from "react";
import PixelIcon from "./components/PixelIcon";
import PixelRobot from "./components/PixelRobot";
import { academy, whatsappLink } from "./config";

type Theme = "dark" | "light";

const programmes = [
  {
    number: "01",
    name: "JavaScript",
    duration: "6 MONTHS",
    level: "FOUNDATION",
    icon: "code" as const,
    description:
      "Build a strong programming foundation through logical thinking, problem-solving and browser-based game development.",
    topics: ["Programming fundamentals", "Variables, data and logic", "Functions and problem-solving", "Browser-based games"],
    project: "A substantial browser-based game",
    accent: "violet",
  },
  {
    number: "02",
    name: "Python",
    duration: "8 MONTHS",
    level: "INTERMEDIATE",
    icon: "terminal" as const,
    description:
      "Develop stronger programming skills by creating applications, solving more complex problems and building adventure games.",
    topics: ["Python fundamentals", "Structured problem-solving", "Application development", "Game logic and design"],
    project: "The Lost Civilization — an adventure game",
    accent: "teal",
  },
  {
    number: "03",
    name: "C++ & Robotics",
    duration: "10 MONTHS",
    level: "ADVANCED",
    icon: "robot" as const,
    description:
      "Explore C++, electronics and robotics, connecting software with the physical world through practical experiments.",
    topics: ["C++ programming", "Electronics fundamentals", "Sensors and circuits", "Robotics and automation"],
    project: "ARGUS — a smart guardian robot",
    accent: "amber",
  },
];

const faqs = [
  {
    q: "Does my child need previous programming experience?",
    a: "No. Beginners are welcome. We assess each child's existing ability and place them at an appropriate starting point.",
  },
  {
    q: "What ages do you accept?",
    a: "We currently organise students into Junior Programmers (ages 6–11) and Teen Programmers (ages 12–17).",
  },
  {
    q: "Are classes online?",
    a: "Yes. Lessons are live and instructor-led, so students can ask questions, write code and receive guidance during class.",
  },
  {
    q: "How often are classes held?",
    a: "Students attend two live lessons each week, on Saturdays and Sundays. The exact class time depends on their age group and programme.",
  },
  {
    q: "Can my child join after a programme has started?",
    a: "Yes. Admissions are open throughout the year. Students complete every required module, including any modules they missed when the curriculum cycles around again.",
  },
  {
    q: "How do you measure progress?",
    a: "We use practical exercises, projects and assessments to check understanding. Progression depends on demonstrated ability, not simply attendance or time spent.",
  },
  {
    q: "Does my child need a laptop?",
    a: "A laptop or desktop computer is strongly recommended for practical coding lessons. Contact us before enrolling if you need advice about device requirements.",
  },
  {
    q: "What happens after JavaScript?",
    a: "Students who complete the JavaScript programme and pass the required assessment can progress to Python, followed by C++ and Robotics.",
  },
];

const learningSteps = [
  ["01", "PROBLEM", "Understand the challenge."],
  ["02", "ALGORITHM", "Think through a solution."],
  ["03", "CODE", "Turn the solution into instructions."],
  ["04", "TEST", "Run the code and find mistakes."],
  ["05", "IMPROVE", "Debug, refine and make it better."],
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function PixelDivider() {
  return <div className="pixel-divider" aria-hidden="true"><span /><span /><span /><span /><span /></div>;
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("pixel-academy-theme");
    return saved === "light" ? "light" : "dark";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedProgramme, setExpandedProgramme] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formStatus, setFormStatus] = useState("");
  const [form, setForm] = useState({
    parent: "",
    phone: "",
    child: "",
    age: "6–11 years",
    experience: "Complete beginner",
    interest: "Building games and apps",
    email: "",
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("pixel-academy-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", theme === "dark" ? "#0b1020" : "#f5f7fc");
  }, [theme]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setMenuOpen(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (academy.whatsappNumber === "2348000000000") {
      setFormStatus("Please configure the academy WhatsApp number in src/config.ts before accepting enquiries.");
      return;
    }
    const message = [
      `Hello ${academy.name}, I would like to book a FREE introductory class.`,
      "",
      `Parent/Guardian: ${form.parent}`,
      `WhatsApp: ${form.phone}`,
      `Email: ${form.email || "Not provided"}`,
      `Child's first name: ${form.child}`,
      `Age group: ${form.age}`,
      `Programming experience: ${form.experience}`,
      `Interest: ${form.interest}`,
    ].join("\n");
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setFormStatus("Your WhatsApp enquiry is ready. Please send the pre-filled message to complete your request.");
  };

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  return (
    <div className="site-shell">
      <div className="ambient-grid" aria-hidden="true" />
      <div className="ambient-orb orb-one" aria-hidden="true" />
      <div className="ambient-orb orb-two" aria-hidden="true" />
      <div className="floating-pixels pixels-one" aria-hidden="true">▪ ▪ ▪</div>
      <div className="floating-pixels pixels-two" aria-hidden="true">▪ ▪ ▪</div>
      <div className="background-robot background-robot-left" aria-hidden="true"><PixelRobot variant="arm" /></div>
      <div className="background-robot background-robot-right" aria-hidden="true"><PixelRobot variant="mini" /></div>

      <header className="topbar">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); scrollTo("home"); }}>
          <span className="brand-mark"><PixelIcon name="robot" size={23} /></span>
          <span className="brand-name">{academy.shortName}<small>THINK. CODE. BUILD.</small></span>
        </a>

        <nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <a href="#programmes" onClick={() => setMenuOpen(false)}>Programmes</a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>Our approach</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#founder" onClick={() => setMenuOpen(false)}>Founder</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
        </nav>

        <div className="topbar-actions">
          <button
            className="theme-toggle pixel-button icon-button"
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            <PixelIcon name={theme === "dark" ? "sun" : "moon"} size={19} />
          </button>
          <button className="pixel-button primary-button header-cta" type="button" onClick={() => scrollTo("enrol")}>
            FREE INTRO CLASS <PixelIcon name="arrow" size={15} />
          </button>
          <button className="pixel-button icon-button mobile-menu-button" type="button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <PixelIcon name={menuOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="status-pill"><span className="status-dot" /> ADMISSIONS OPEN · AGES 6–17</div>
            <p className="hero-kicker">THE NEXT GENERATION OF THINKERS</p>
            <h1>DON'T JUST<br /><span>USE</span> TECHNOLOGY.<br /><span className="accent-text">CREATE</span> WITH IT.</h1>
            <p className="hero-description">
              We teach children and teenagers how to think logically, solve problems and build real things with programming.
            </p>
            <div className="hero-actions">
              <button className="pixel-button primary-button large-button" onClick={() => scrollTo("enrol")}>
                BOOK A FREE CLASS <PixelIcon name="arrow" size={16} />
              </button>
              <button className="pixel-button secondary-button large-button" onClick={() => scrollTo("programmes")}>
                EXPLORE PROGRAMMES
              </button>
            </div>
            <div className="hero-proof">
              <span><PixelIcon name="users" size={17} /> AGES 6–17</span>
              <i />
              <span><PixelIcon name="calendar" size={17} /> WEEKEND CLASSES</span>
              <i />
              <span><PixelIcon name="target" size={17} /> PROJECT-BASED</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="art-orbit orbit-a" />
            <div className="art-orbit orbit-b" />
            <div className="art-label label-top"><span className="status-dot" /> SYSTEM ONLINE</div>
            <div className="hero-robot"><PixelRobot /></div>
            <div className="art-chip chip-code"><PixelIcon name="code" size={18} /><span>0101<br />1010</span></div>
            <div className="art-chip chip-game"><PixelIcon name="game" size={19} /><span>GAME<br />DEV</span></div>
            <div className="art-chip chip-bot"><PixelIcon name="robot" size={18} /><span>BUILD<br />ROBOTS</span></div>
            <div className="art-label label-bottom">PROBLEM SOLVERS IN PROGRESS_</div>
            <div className="scan-line" />
          </div>
          <div className="hero-bottom-note"><span>SCROLL TO EXPLORE</span><span className="scroll-track"><i /></span><span>01 / 09</span></div>
        </section>

        <section className="stats-strip section-wrap" aria-label="Academy highlights">
          <div><strong>24</strong><span>MONTH LEARNING PATHWAY</span></div>
          <div><strong>03</strong><span>PROGRAMMING STAGES</span></div>
          <div><strong>02</strong><span>LIVE LESSONS / WEEK</span></div>
          <div><strong>100%</strong><span>PRACTICAL LEARNING FOCUS</span></div>
        </section>

        <section className="section-wrap content-section" id="programmes">
          <div className="pixel-panel programmes-panel">
            <SectionHeading eyebrow="02 / THE LEARNING PATHWAY" title="THREE STAGES. ONE BIG JOURNEY." description="A structured 24-month pathway that takes students from programming foundations to building intelligent machines." />
            <div className="pathway-note"><PixelIcon name="shield" size={19} /><span>Students progress through the stages in order. Each stage requires successful completion and assessment before moving forward.</span></div>
            <div className="programme-grid">
              {programmes.map((programme) => (
                <article className={`programme-card ${programme.accent}`} key={programme.number}>
                  <div className="programme-card-top">
                    <span className="programme-number">{programme.number} / 03</span>
                    <span className="programme-level">{programme.level}</span>
                  </div>
                  <div className="programme-icon"><PixelIcon name={programme.icon} size={34} /></div>
                  <h3>{programme.name}</h3>
                  <span className="programme-duration">{programme.duration}</span>
                  <p>{programme.description}</p>
                  <button className="text-button" onClick={() => setExpandedProgramme(expandedProgramme === programme.number ? null : programme.number)}>
                    {expandedProgramme === programme.number ? "CLOSE DETAILS" : "EXPLORE STAGE"}
                    <PixelIcon name={expandedProgramme === programme.number ? "chevron" : "arrow"} size={15} />
                  </button>
                  {expandedProgramme === programme.number && (
                    <div className="programme-details">
                      <strong>WHAT STUDENTS EXPLORE</strong>
                      <ul>{programme.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
                      <div className="capstone"><span>FINAL PROJECT</span><strong>{programme.project}</strong></div>
                    </div>
                  )}
                </article>
              ))}
            </div>
            <div className="pathway-footer">
              <div className="pathway-track"><span /><span /><span /></div>
              <p>JAVASCRIPT <b>→</b> PYTHON <b>→</b> C++ & ROBOTICS</p>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="approach">
          <div className="pixel-panel approach-panel">
            <div className="approach-intro">
              <SectionHeading eyebrow="03 / OUR TEACHING PHILOSOPHY" title="WE DON'T TEACH COPY-AND-PASTE CODING." description="We teach children to think like programmers. Every lesson starts with a challenge, not a wall of definitions." />
              <div className="approach-callout"><PixelIcon name="bulb" size={27} /><p>Understand the problem first. Then figure out how to make the computer solve it.</p></div>
            </div>
            <div className="steps-list">
              {learningSteps.map(([number, title, description], index) => (
                <div className="learning-step" key={number}>
                  <span className="step-number">{number}</span>
                  <div className="step-copy"><strong>{title}</strong><span>{description}</span></div>
                  {index < learningSteps.length - 1 && <span className="step-connector" />}
                  <PixelIcon name={index === 0 ? "target" : index === 1 ? "bulb" : index === 2 ? "code" : index === 3 ? "check" : "spark"} size={23} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="how-it-works">
          <div className="pixel-panel">
            <SectionHeading eyebrow="04 / THE CLASSROOM" title="A CLEAR STRUCTURE. ROOM TO GROW." description="A supportive, instructor-led environment where students learn at a pace that builds real understanding." />
            <div className="how-grid">
              <div className="how-card"><PixelIcon name="users" size={29} /><span className="mini-label">AGE GROUPS</span><h3>Two learning groups</h3><p>Junior Programmers (6–11) and Teen Programmers (12–17), with placement based on age and existing ability.</p></div>
              <div className="how-card"><PixelIcon name="calendar" size={29} /><span className="mini-label">WEEKLY SCHEDULE</span><h3>Saturday + Sunday</h3><p>Two live lessons every week. Each session builds on the week's learning rather than simply repeating it.</p></div>
              <div className="how-card"><PixelIcon name="target" size={29} /><span className="mini-label">PRACTICAL LEARNING</span><h3>Projects every month</h3><p>Students practise concepts through guided exercises, independent challenges and monthly projects.</p></div>
              <div className="how-card"><PixelIcon name="check" size={29} /><span className="mini-label">PROGRESSION</span><h3>Learn before moving on</h3><p>Assessments and completed modules determine progression. Attendance alone does not equal completion.</p></div>
            </div>
            <div className="schedule-note"><PixelIcon name="clock" size={20} /><div><strong>CLASS TIMES</strong><p>Class times are assigned according to age group and active programme. Contact us to confirm the current available slot.</p></div></div>
            <div className="admission-note"><span className="admission-badge">OPEN ADMISSIONS</span><p>Students can enquire and join throughout the year. If a student joins midway through a curriculum cycle, any outstanding modules are completed when the cycle repeats.</p></div>
          </div>
        </section>

        <section className="section-wrap content-section" id="projects">
          <div className="pixel-panel projects-panel">
            <SectionHeading eyebrow="05 / THE BUILD ZONE" title="LESS TALK. MORE BUILDING." description="Students use what they learn to create projects they can explain, improve and be proud of." />
            <div className="project-grid">
              <div className="project-tile project-game">
                <div className="project-visual game-visual"><div className="game-sun" /><div className="game-cloud cloud-a" /><div className="game-cloud cloud-b" /><div className="game-ground" /><div className="game-player" /><div className="game-coin" /></div>
                <div className="project-info"><span>01 / JAVASCRIPT</span><h3>Browser game lab</h3><p>Build interactive games and learn how code controls what happens on screen.</p></div>
              </div>
              <div className="project-tile project-python">
                <div className="project-visual python-visual"><div className="pixel-mountain mountain-a" /><div className="pixel-mountain mountain-b" /><div className="pixel-door" /><div className="pixel-star star-a">✦</div><div className="pixel-star star-b">✦</div></div>
                <div className="project-info"><span>02 / PYTHON</span><h3>The Lost Civilization</h3><p>Design an adventure game with challenges, decisions and interactive logic.</p></div>
              </div>
              <div className="project-tile project-robot">
                <div className="project-visual robot-visual"><PixelRobot variant="mini" /><span className="robot-signal signal-a" /><span className="robot-signal signal-b" /></div>
                <div className="project-info"><span>03 / C++ & ROBOTICS</span><h3>ARGUS</h3><p>Explore how programming can bring a physical robot to life.</p></div>
              </div>
            </div>
            <p className="project-disclaimer">Project visuals are illustrative concepts. Final student projects will reflect each learner's progress and creativity.</p>
          </div>
        </section>

        <section className="section-wrap content-section" id="class-experience">
          <div className="pixel-panel class-experience-panel">
            <SectionHeading eyebrow="06 / INSIDE A LIVE SESSION" title="LEARN LIVE. KEEP EVERY LESSON." description="Our classes are live, guided and carefully documented, so students can focus on learning and revisit what they have covered." />
            <div className="experience-grid">
              <article className="experience-card">
                <PixelIcon name="play" size={30} />
                <span className="mini-label">LIVE ONLINE CLASSES</span>
                <h3>Learn together on Google Meet</h3>
                <p>Every lesson takes place live on Google Meet using our premium teaching setup. Students can ask questions, share their work and get guidance as they code.</p>
              </article>
              <article className="experience-card">
                <PixelIcon name="clock" size={30} />
                <span className="mini-label">RECORDINGS & NOTES</span>
                <h3>Revisit the lesson anytime</h3>
                <p>Sessions are recorded, and Google’s note-taking tools help capture important points. Students can revisit the lesson video whenever they need a refresher.</p>
              </article>
              <article className="experience-card">
                <PixelIcon name="code" size={30} />
                <span className="mini-label">A RECORD OF THEIR WORK</span>
                <h3>Their code stays with them</h3>
                <p>We keep each student’s classwork in code form as well as video recordings of the sessions. They can return to the code, review how it works and keep practising.</p>
              </article>
            </div>
            <div className="experience-schedule">
              <div><PixelIcon name="calendar" size={24} /><span><strong>SATURDAYS & SUNDAYS</strong><small>Two live sessions every week</small></span></div>
              <div><PixelIcon name="clock" size={24} /><span><strong>2 HOURS PER SESSION</strong><small>Plenty of time to understand, build and practise</small></span></div>
            </div>
          </div>
        </section>
        <section className="section-wrap content-section" id="founder">
          <div className="pixel-panel founder-panel">
            <div className="founder-visual">
              <div className="founder-frame">
                <img className="founder-photo" src="/images/frank-adeleye.png" alt="Frank Adeleye, founder and lead instructor of Young Programmers Club" />
                <div className="founder-stamp">THE HUMAN<br />BEHIND THE<br />PIXELS.</div>
              </div>
              <span className="founder-caption">01 PERSON · BIG IDEAS · REAL LEARNING</span>
            </div>
            <div className="founder-copy">
              <SectionHeading eyebrow="07 / MEET THE FOUNDER" title="HELLO, I'M YOUR INSTRUCTOR." />
              <p className="founder-role">{academy.founderRole}</p>
              <p>{academy.founderBio}</p>
              <p>My goal is to help young learners become confident problem-solvers who can turn their ideas into things that work.</p>
              <a className="founder-link" href="https://linkedin.com/in/frank-adeleye" target="_blank" rel="noopener noreferrer">
                <PixelIcon name="arrow" size={15} /> VIEW MY LINKEDIN PROFILE
              </a>
              <div className="founder-signoff">LET'S BUILD SOMETHING GREAT. <PixelIcon name="spark" size={17} /></div>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="testimonials">
          <div className="pixel-panel testimonial-panel">
            <SectionHeading eyebrow="08 / PARENT VOICES" title="TRUST STARTS WITH THE EXPERIENCE." description="We believe the best measure of our teaching is the confidence, curiosity and progress parents see in their children." />
            <div className="testimonial-empty">
              <PixelIcon name="message" size={31} />
              <strong>REAL PARENT STORIES BELONG HERE.</strong>
              <p>We're preparing this space for genuine feedback from families. We don't publish invented reviews or made-up ratings.</p>
            </div>
          </div>
        </section>

        <section className="section-wrap content-section" id="faq">
          <div className="pixel-panel faq-panel">
            <SectionHeading eyebrow="09 / GOOD QUESTIONS" title="A FEW THINGS YOU MAY BE WONDERING." />
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div className={`faq-item ${openFaq === index ? "faq-open" : ""}`} key={faq.q}>
                  <button type="button" className="faq-question" onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}>
                    <span><b>{String(index + 1).padStart(2, "0")}</b>{faq.q}</span>
                    <PixelIcon name={openFaq === index ? "close" : "plus"} size={18} />
                  </button>
                  {openFaq === index && <p className="faq-answer">{faq.a}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap content-section enrol-section" id="enrol">
          <div className="pixel-panel enrol-panel">
            <div className="enrol-copy">
              <span className="eyebrow">10 / YOUR CHILD'S NEXT CHAPTER</span>
              <h2>READY TO<br /><span>BUILD</span> SOMETHING?</h2>
              <p>Book a FREE introductory class. Meet the teaching approach, ask questions and discover whether the academy is right for your child.</p>
              <div className="free-class-stamp"><PixelIcon name="gift" size={24} /><span>FIRST CLASS<br /><b>ON US.</b></span></div>
              <div className="enrol-points"><span><PixelIcon name="check" size={16} /> No payment for the introductory class</span><span><PixelIcon name="check" size={16} /> Parent-led enquiry</span><span><PixelIcon name="check" size={16} /> No previous experience required</span></div>
            </div>
            <form className="enrol-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span className="mini-label">START HERE</span><h3>BOOK A FREE INTRO CLASS</h3><p>Tell us a little about your child. We'll get back to you.</p></div>
              <label>Parent / guardian name<input required value={form.parent} onChange={(e) => updateField("parent", e.target.value)} placeholder="Your full name" /></label>
              <div className="form-row">
                <label>WhatsApp number<input required type="tel" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="+234..." /></label>
                <label><span className="field-label-line"><span>Email</span><span className="optional-label">OPTIONAL</span></span><input type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} placeholder="you@email.com" /></label>
              </div>
              <label>Child's first name<input required value={form.child} onChange={(e) => updateField("child", e.target.value)} placeholder="First name only" /></label>
              <div className="form-row">
                <label>Age group<select value={form.age} onChange={(e) => updateField("age", e.target.value)}><option>6–11 years</option><option>12–17 years</option></select></label>
                <label>Experience<select value={form.experience} onChange={(e) => updateField("experience", e.target.value)}><option>Complete beginner</option><option>Some experience</option><option>Already knows programming</option></select></label>
              </div>
              <label>What interests your child?<select value={form.interest} onChange={(e) => updateField("interest", e.target.value)}><option>Building games and apps</option><option>Robotics and technology</option><option>Learning programming generally</option><option>Not sure yet</option></select></label>
              <button className="pixel-button primary-button submit-button" type="submit">REQUEST FREE INTRO CLASS <PixelIcon name="arrow" size={16} /></button>
              {formStatus && <p className="form-status" role="status">{formStatus}</p>}
              <small className="privacy-note">Your enquiry is handled by the academy. Please don't submit sensitive personal information about your child.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <div className="footer-main">
          <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); scrollTo("home"); }}>
            <span className="brand-mark"><PixelIcon name="robot" size={22} /></span>
            <span className="brand-name">{academy.shortName}<small>THINK. CODE. BUILD.</small></span>
          </a>
          <p>Helping young minds move from consuming technology to creating with it.</p>
          <button className="pixel-button secondary-button" onClick={() => scrollTo("enrol")}>BOOK A FREE CLASS <PixelIcon name="arrow" size={14} /></button>
        </div>
        <PixelDivider />
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {academy.name}. ALL RIGHTS RESERVED.</span>
          <span>MADE FOR CURIOUS MINDS <PixelIcon name="spark" size={13} /></span>
          <button className="back-top" onClick={() => scrollTo("home")}>BACK TO TOP ↑</button>
        </div>
      </footer>

      <a className="floating-enrol" href="#enrol" onClick={(e) => { e.preventDefault(); scrollTo("enrol"); }}>
        <PixelIcon name="message" size={18} /><span>FREE INTRO CLASS</span>
      </a>
      <a
        className="floating-whatsapp"
        href={whatsappLink("Hello Young Programmers Club! I'd like to enquire about your programming classes.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with the founder on WhatsApp"
      >
        <span className="whatsapp-pixel-icon" aria-hidden="true"><PixelIcon name="message" size={23} /><b>WA</b></span>
        <span className="whatsapp-cta-copy"><strong>CHAT WITH ME NOW</strong><small>ONE TAP TO WHATSAPP</small></span>
      </a>
    </div>
  );
}

export default App;
