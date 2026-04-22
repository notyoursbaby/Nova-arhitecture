import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const slides = [
    {
      label: 'Our Success', num: '01/03',
      text: `We are living in a time of rapid urban growth with increasingly busy and fast lifestyles characterized by movement and commotion – so much so that the need to humanize architecture has never been more important. This means reconsidering the form and functions of our buildings and the materials we use, a prevalent trend in our industry which, more and more, seeks to provide an environment that understands people's needs and shield them from the noise and bustle of the city streets. This encapsulates the Novo Design & Build approach. It begins with our name, one which promises authentic human feelings, taking us back to a time of serenity and spaciousness and looking ahead to 'smart', modern solutions.`,
    },
    {
      label: 'Our Vision', num: '02/03',
      text: `To be the first choice for quality in implementation and innovation of ideas in all interior and exterior decorations and finishes. We strive to create spaces that transcend the ordinary, blending timeless design principles with contemporary sensibilities.`,
    },
    {
      label: 'Our Mission', num: '03/03',
      text: `To achieve uniqueness in all that we do, adding elements of nature in order to humanize the spaces we create, balancing form, function and aesthetics. Every project is an opportunity to push boundaries and redefine what modern architecture means.`,
    },
  ];

  return (
    <div className="page">

      {/* NAV */}
      <nav className={`nav${scrolled ? ' nav--stuck' : ''}`}>
        <div className="wrap nav__row">
          <div className="logo">
            <div className="logo__sq">
              <span className="logo__c">n</span><span className="logo__c logo__c--g">o</span>
              <span className="logo__c">v</span><span className="logo__c logo__c--g">o</span>
            </div>
          </div>
          <ul className="nav__links">
            <li><a href="#hero">About</a></li>
            <li><a href="#service">Service</a></li>
            <li><a href="#project">Project</a></li>
            <li><a href="#team">Team</a></li>
          </ul>
          <button className="nav__btn">Contact Us &nbsp;→</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="wrap">
          {/* Row 1: headline left, image center+right, sidebar right */}
          <div className="hero__grid">
            <div className="hero__hl">
              <h1>Our <em>Implicit Belief</em> in<br /><span className="gold">Architecture's Dynamism</span></h1>
            </div>
            <div className="hero__img">
              <div className="frame">
                <img src="/images/hero-house.jpg" alt="Architecture" />
              </div>
            </div>
            <div className="hero__side">
              <p className="hero__side-desc">Decorations and finishes of ideas in all interior and exterior implementation.</p>
              <p className="hero__side-gold">To achieve uniqueness in all that we do, adding elements of nature</p>
              <div className="hero__thumb">
                <img src="/images/horses-night.jpg" alt="Horses at night" />
              </div>
            </div>
          </div>

          {/* Row 2: video ring left, counter, text right */}
          <div className="hero__bot">
            <div className="vring">
              <svg viewBox="0 0 100 100"><defs><path id="cp" d="M50,50 m-35,0 a35,35 0 1,1 70,0 a35,35 0 1,1 -70,0"/></defs>
                <text fontSize="8.8" fill="#253545" letterSpacing="4"><textPath href="#cp">VIEW OUR WORK • VIEW OUR WORK • </textPath></text>
              </svg>
              <span className="vring__play">▶</span>
            </div>
            <span className="hero__ctr">01/03</span>
            <p className="hero__bot-txt">Our architectural team excels at creating visually appealing and function-driven spaces. We specialize in residential, commercial, and industrial architectural design, tailoring our designs to meet the unique needs of each client</p>
          </div>
        </div>

        <div className="hr" />
        <div className="wrap hero__bar">
          <span>Our Success</span><span>01/03</span>
        </div>
      </section>

      {/* DARK INTRO */}
      <section className="dark" id="service">
        <div className="wrap">
          <p className="dark__tag">Innovative architectural designs</p>
          <h2 className="dark__h2">The place where you spend your<br />time is a direct reflection of your culture</h2>
          <div className="frame frame--dark">
            <img src="/images/stone-villa.jpg" alt="Stone villa" className="dark__img" />
          </div>
          <p className="dark__sub">Our works goes through three stages</p>
        </div>
      </section>

      {/* PROCESS */}
      <section className="proc" id="project">
        <div className="wrap">

          <div className="proc__step">
            <div className="proc__left">
              <span className="proc__n">01</span>
              <div className="proc__bar" />
              <h3 className="proc__title">Design</h3>
            </div>
            <div className="proc__img">
              <img src="/images/blueprint-design.png" alt="Design" />
            </div>
            <div className="proc__txt">
              <p>The design stage begins by developing an understanding of our clients' needs and predispositions in an initial consultation with one of our designers. After this dialogue, we present the first draft of the design with a full explanation of our suggestions and their rationale.</p>
              <p>After client feedback, we rework our design to include any required modifications.</p>
              <p>After their approval we finalize the design and take full measurements.</p>
            </div>
          </div>
          <div className="proc__btnrow"><button className="obtn">View Project &nbsp;→</button></div>
          <div className="hr hr--dim" />

          <div className="proc__step">
            <div className="proc__left">
              <span className="proc__n">02</span>
              <div className="proc__bar" />
              <h3 className="proc__title">Pricing and<br />Materials Approval</h3>
            </div>
            <div className="proc__img">
              <img src="/images/materials.png" alt="Materials" />
            </div>
            <div className="proc__txt">
              <p>Once full measurements have been calculated and quantities estimated,</p>
              <p>We present a comprehensive cost analysis, giving clients a range of material options commensurate with their project and budget.</p>
            </div>
          </div>
          <div className="proc__btnrow"><button className="obtn">View Project &nbsp;→</button></div>
          <div className="hr hr--dim" />

          <div className="proc__step">
            <div className="proc__left">
              <span className="proc__n">03</span>
              <div className="proc__bar" />
              <h3 className="proc__title">Implementation</h3>
            </div>
            <div className="proc__img">
              <img src="/images/construction-worker.png" alt="Implementation" />
            </div>
            <div className="proc__txt">
              <p>After approving the plans and with the clients approval of carefully chosen materials,</p>
              <p>We carry out the finishing and decoration work, monitoring the fit-out throughout its progress.</p>
              <p>After this, we provide our clients with peace of mind thanks to our aftersales service.</p>
            </div>
          </div>
          <div className="proc__btnrow"><button className="obtn">View Project &nbsp;→</button></div>

        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="wrap">
          <div className="hr hr--gold" />
          <div className="stats__row">
            <div className="stats__col">
              <span className="stats__n">12+</span>
              <span className="stats__l">Branches</span>
            </div>
            <div className="stats__col stats__col--bdr">
              <span className="stats__n">10K+</span>
              <span className="stats__l">Successful Projects</span>
            </div>
            <div className="stats__col">
              <span className="stats__n">2M</span>
              <span className="stats__l">Satisfied Client</span>
            </div>
          </div>
          <div className="hr hr--gold" />
        </div>
      </section>

      {/* DREAM HOME */}
      <section className="dream">
        <div className="wrap">
          <h2 className="dream__h2">One step towards your dream home</h2>
          <p className="dream__sub">Challenging ourselves in every project</p>

          <div className="dream__layout">
            {/* Left: bust + text */}
            <div className="dream__left">
              <div className="dream__bust">
                <img src="/images/bust-sculpture.png" alt="Bust sculpture" />
              </div>
              <p className="dream__txt">
                We are also committed to bioengineering in order to produce a healthier and more
                sustainable environment in all our solutions, utilizing nature to create humane spaces
                that stand out from the visual monotony of the urban landscape.
              </p>
            </div>

            {/* Right: horses on top (gold framed), garden below overlapping */}
            <div className="dream__right">
              <div className="dream__horses">
                <img src="/images/horses-statue.png" alt="Horse statues" />
              </div>
              <div className="dream__garden">
                <img src="/images/garden-arch.png" alt="Garden arch" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION (dark) */}
      <section className="intro" id="team">
        <div className="wrap">
          <div className="intro__grid">
            <div className="intro__left">
              <h2 className="intro__title">Intrduction</h2>
              <p className="intro__desc">We are living in a time of rapid urban growth with increasingly busy and fast lifestyles characterized by movement and commotion – so much so that the need to humanize architecture has never been more important.</p>

              <div className="acc">
                <div className="acc__item">
                  <div className="acc__head"><span>Our Vision</span><span className="acc__icon">↗</span></div>
                  <div className="acc__bar" />
                  <p className="acc__body">To be the first choice for quality in implementation and innovation of ideas in all interior and exterior decorations and finishes.</p>
                  <div className="hr hr--dim" />
                </div>
                <div className="acc__item">
                  <div className="acc__head"><span>Our Mission</span><span className="acc__icon">↗</span></div>
                  <div className="acc__bar" />
                  <p className="acc__body">To achieve uniqueness in all that we do, adding elements of nature in order to humanize the spaces we create, balancing form, function and aesthetics.</p>
                  <div className="hr hr--dim" />
                </div>
                <div className="acc__item">
                  <div className="acc__head"><span>Our Work</span><span className="acc__icon">↗</span></div>
                  <div className="acc__bar" />
                  <p className="acc__body">All Novo work is undertaken under one brand in order to ensure quality in materials and implementation. We pride ourselves in offering inimitable ideas and solutions which create harmony and coherence between each stage of the project. We employ familiar materials but use them innovatively.</p>
                  <div className="hr hr--dim" />
                </div>
              </div>
            </div>

            <div className="intro__right">
              <div className="frame frame--top">
                <img src="/images/sand-installation.png" alt="Sand installation" className="intro__img" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUCCESS */}
      <section className="succ">
        <div className="wrap">
          <div className="hr" />
          <div className="succ__meta">
            <span>{slides[slide].label}</span>
            <span>{slides[slide].num}</span>
          </div>
          <div className="succ__body">
            <p className="succ__txt">{slides[slide].text}</p>
            <button className="succ__next" onClick={() => setSlide(p => (p + 1) % slides.length)}>Next</button>
          </div>
          <div className="hr" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="foot">
        <div className="wrap foot__grid">
          <div className="foot__info">
            <p className="foot__also">Also get in touch</p>
            <p>e: info@novo.sa</p>
            <p>t:&nbsp; +966 11 2111 090</p>
            <p>m:&nbsp; +966 575 77 8888</p>
            <p className="foot__web">novo-sa.com</p>
            <p className="foot__addr">4858 King Abdulaziz Road, Al<br />Rabeeh, 7542, Riyadh 13315<br />Saudi Arabia</p>
            <div className="foot__logo">
              <div className="logo__sq logo__sq--lg">
                <span className="logo__c">n</span><span className="logo__c logo__c--g">o</span>
                <span className="logo__c">v</span><span className="logo__c logo__c--g">o</span>
              </div>
            </div>
          </div>

          <div className="foot__vl" />

          <div className="foot__form">
            <h2 className="foot__ftitle">Register your inteest</h2>
            <p className="foot__fsub">Construction commencing during 2023 earthworks. season.</p>
            <div className="fld">
              <input type="text" placeholder="e.g. Mohammed" className="fld__i" />
              <label className="fld__l">YOUR NAME</label>
            </div>
            <div className="fld">
              <input type="email" placeholder="e.g. mohammed@gmail.com" className="fld__i" />
              <label className="fld__l">YOUR E-MAIL</label>
            </div>
            <div className="fld">
              <input type="text" placeholder="e.g. Hello!" className="fld__i" />
              <label className="fld__l">YOUR MESSAGES</label>
            </div>
            <div className="hr" style={{marginBottom:'24px'}} />
            <button className="foot__send">Send Message &nbsp;→</button>
          </div>
        </div>
      </footer>

    </div>
  );
}
