import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';

export default function Home() {
  // Stagger parameters for animations
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] }
    }
  };

  const textScrambleVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] }
    }
  };

  useEffect(() => {
    // Scroll to section on load if hash present
    const hash = window.location.hash;
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          window.scrollTo({
            top: el.offsetTop - 100,
            behavior: 'smooth'
          });
        }
      }, 150);
    }
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 100,
        behavior: 'smooth'
      });
    }
  };

  // Scramble letters or word split animation helper
  const SplitText = ({ text }) => {
    return (
      <span style={{ display: 'inline-block' }}>
        {text.split('').map((char, index) => (
          <motion.span
            key={index}
            style={{ display: 'inline-block', whiteSpace: 'pre' }}
            variants={{
              hidden: { opacity: 0, y: '50%' },
              show: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          >
            {char}
          </motion.span>
        ))}
      </span>
    );
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* ─── Hero Section ─── */}
      <section className="hero container" id="hero">
        <div className="hero__wrapper">
          <div className="hero__content">
            <motion.span 
              className="hero__eyebrow text-nav-meta text-secondary"
              initial={{ opacity: 0, letterSpacing: '0.01em' }}
              animate={{ opacity: 1, letterSpacing: '0.05em' }}
              transition={{ duration: 1, ease: 'easeOut' }}
            >
              MULTIDISCIPLINARY CREATIVE
            </motion.span>
            
            <h1 className="hero__title">
              <motion.span
                variants={staggerContainer}
                initial="hidden"
                animate="show"
                style={{ display: 'block' }}
              >
                <SplitText text="I CREATE" /><br />
                <SplitText text="EXPERIENCES" />
              </motion.span>
            </h1>

            <motion.p 
              className="hero__subtitle text-body-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
            >
              Every edit, every transition, every frame, every composition, and every design choice exists to make people
              feel something. I don't simply create visuals — I create experiences.
            </motion.p>

            <motion.div 
              className="hero__cta-row"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
            >
              <a href="#work" onClick={(e) => scrollToSection(e, 'work')} className="pill-btn">
                VIEW WORK
              </a>
              <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="pill-btn pill-btn--outline">
                GET IN TOUCH
              </a>
            </motion.div>
          </div>

          <motion.div 
            className="hero__image-container"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
          >
            <div className="hero__image-frame">
              <img 
                className="hero__image" 
                src="/icons8-team-FcLyt7lW5wg-unsplash.jpg" 
                alt="Grayscale architectural detail" 
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Selected Works ─── */}
      <section className="works container hairline-border-t" id="work">
        <div className="section-header">
          <motion.h2 
            className="text-headline-lg"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <SplitText text="Selected Works" />
          </motion.h2>
        </div>

        <div className="works__grid">
          <ProjectCard 
            title="MONOLITH"
            tags="VIDEO EDITING · MOTION GRAPHICS"
            image="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80"
          />
          <ProjectCard 
            title="VOID STRUCTURE"
            tags="3D DESIGN · VISUALIZATION"
            image="/ticket_1.png"
            link="/project/void-structure"
          />
          <ProjectCard 
            title="SYNTHESIS"
            tags="AI CONTENT CREATION"
            image="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80"
          />
          <ProjectCard 
            title="FORM & FUNCTION"
            tags="GRAPHIC DESIGN · BRANDING"
            image="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80"
          />
        </div>
      </section>

      {/* ─── About ─── */}
      <section className="about container hairline-border-t" id="about">
        <div className="section-header">
          <motion.h2 
            className="text-headline-lg"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <SplitText text="About" />
          </motion.h2>
        </div>

        <div className="about__grid">
          <motion.div 
            className="about__text"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <p>
              I'm Nihal Suryawanshi — a multidisciplinary creative specializing in Video Editing while exploring the
              intersection of storytelling, motion, AI, and design.
            </p>
            <p>
              Over the years I've worked across different creative disciplines, solving creative problems and transforming
              ideas into visuals that connect with audiences. Every project is an opportunity to learn something new while
              pushing the quality higher than the last.
            </p>
            <div className="about__disciplines">
              <span className="about__chip">Video Editing</span>
              <span className="about__chip">3D Design</span>
              <span className="about__chip">AI Content</span>
              <span className="about__chip">Graphic Design</span>
            </div>
          </motion.div>

          <motion.div 
            className="about__philosophy"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <blockquote>
              I don't simply create visuals. I create experiences. Whether it's a fast-paced edit, a cinematic sequence,
              an AI-generated visual, or a graphic design piece — the goal remains the same: tell better stories, capture
              attention, leave a lasting impression.
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* ─── Skills / Disciplines ─── */}
      <section className="disciplines container hairline-border-t" id="skills">
        <div className="section-header">
          <motion.h2 
            className="text-headline-lg"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <SplitText text="Disciplines" />
          </motion.h2>
        </div>

        <motion.div 
          className="disciplines__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Card 1 */}
          <motion.div className="discipline-card" variants={fadeInUp}>
            <span className="material-symbols-outlined discipline-card__icon">movie_edit</span>
            <h3 class="discipline-card__title">Video Editing</h3>
            <p class="discipline-card__description text-body-md text-secondary">
              From cinematic storytelling and social media content to fast-paced edits, motion graphics, VFX integration,
              and creative transitions — edits that maintain attention and enhance the narrative.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div className="discipline-card" variants={fadeInUp}>
            <span className="material-symbols-outlined discipline-card__icon">view_in_ar</span>
            <h3 class="discipline-card__title">3D Design</h3>
            <p class="discipline-card__description text-body-md text-secondary">
              Creating stylized and realistic 3D visuals that blend seamlessly with motion graphics and video content.
              Comfortable with lighting, composition, animation, and cinematic scenes.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div className="discipline-card" variants={fadeInUp}>
            <span className="material-symbols-outlined discipline-card__icon">memory</span>
            <h3 class="discipline-card__title">AI Content Creation</h3>
            <p class="discipline-card__description text-body-md text-secondary">
              Leveraging modern AI tools to accelerate ideation, concept development, image generation, and creative
              experimentation while maintaining strong human creative direction.
            </p>
          </motion.div>

          {/* Card 4 */}
          <motion.div className="discipline-card" variants={fadeInUp}>
            <span className="material-symbols-outlined discipline-card__icon">design_services</span>
            <h3 class="discipline-card__title">Graphic Design</h3>
            <p class="discipline-card__description text-body-md text-secondary">
              Designing clean, impactful visuals for branding, social media, marketing materials, thumbnails, posters, and
              digital campaigns with strong attention to typography and visual hierarchy.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── Creative Philosophy ─── */}
      <motion.section 
        className="philosophy container hairline-border-t" 
        id="philosophy"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1 }}
      >
        <p className="philosophy__quote">
          "Great creative work isn't about adding more.<br />
          It's about knowing <em>what deserves attention</em>.<br />
          Every animation, transition, frame, and interaction<br />
          should exist for a reason."
        </p>
        <span className="philosophy__author text-nav-meta text-secondary">— NIHAL SURYAWANSHI</span>
      </motion.section>

      {/* ─── Process ─── */}
      <section className="process container hairline-border-t" id="process">
        <div className="section-header">
          <motion.h2 
            className="text-headline-lg"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <SplitText text="Process" />
          </motion.h2>
        </div>

        <motion.div 
          className="process__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Step 1 */}
          <motion.div className="process-step" variants={fadeInUp}>
            <span className="process-step__number text-nav-meta">01</span>
            <h3 className="process-step__title">Discover</h3>
            <p className="process-step__description text-body-md text-secondary">
              Understanding the idea, audience, and objective. Research, ideation, and defining the core creative concept.
            </p>
          </motion.div>

          {/* Step 2 */}
          <motion.div className="process-step" variants={fadeInUp}>
            <span className="process-step__number text-nav-meta">02</span>
            <h3 className="process-step__title">Design</h3>
            <p className="process-step__description text-body-md text-secondary">
              Creating concepts that balance aesthetics with functionality. Establishing mood, lighting, and form.
            </p>
          </motion.div>

          {/* Step 3 */}
          <motion.div className="process-step" variants={fadeInUp}>
            <span className="process-step__number text-nav-meta">03</span>
            <h3 className="process-step__title">Refine</h3>
            <p className="process-step__description text-body-md text-secondary">
              Polishing every detail through iteration, feedback, and experimentation. Adjusting pacing, contrast, and
              coherence.
            </p>
          </motion.div>

          {/* Step 4 */}
          <motion.div className="process-step" variants={fadeInUp}>
            <span className="process-step__number text-nav-meta">04</span>
            <h3 className="process-step__title">Deliver</h3>
            <p className="process-step__description text-body-md text-secondary">
              Producing high-quality work that exceeds expectations and leaves a lasting impact on the audience.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── Contact ─── */}
      <section className="contact container hairline-border-t" id="contact">
        <motion.span 
          className="contact__eyebrow text-nav-meta"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          LET'S BUILD SOMETHING UNFORGETTABLE
        </motion.span>
        
        <motion.a 
          href="mailto:hello@nihalsuryawanshi.com" 
          className="contact__email"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          HELLO@NIHAL.COM
        </motion.a>

        <div className="contact__social">
          <a href="#" className="contact__social-link text-nav-meta">INSTAGRAM</a>
          <a href="#" className="contact__social-link text-nav-meta">LINKEDIN</a>
          <a href="#" className="contact__social-link text-nav-meta">BEHANCE</a>
        </div>
      </section>
    </motion.main>
  );
}
