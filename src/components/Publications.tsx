import { MdArrowOutward } from "react-icons/md";
import { config } from "../config";
import "./styles/Publications.css";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Publications = () => {
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".publications-section",
        start: "top 80%",
        end: "bottom center",
        toggleActions: "play none none none",
      },
    });

    tl.fromTo(
      ".publications-section h2",
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );

    tl.fromTo(
      ".pub-card, .edu-card, .cert-card, .achievement-card",
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" },
      "-=0.4"
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div className="publications-section section-container">
      <div className="publications-container">
        <h2>
          Published <span>&</span>
          <br /> Research
        </h2>

        {/* Published Papers */}
        <div className="pub-group">
          <h3 className="pub-group-title">Published Papers</h3>
          <div className="pub-cards">
            {config.publications.map((pub, index) => (
              <a
                key={index}
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pub-card"
                data-cursor="disable"
              >
                <div className="pub-card-content">
                  <h4>{pub.title}</h4>
                  <span className="pub-conference">{pub.conference}</span>
                  <p>{pub.description}</p>
                </div>
                <MdArrowOutward className="pub-arrow" />
              </a>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="pub-group">
          <h3 className="pub-group-title">Education</h3>
          <div className="pub-cards">
            {config.education.map((edu, index) => (
              <div key={index} className="edu-card">
                <div className="edu-card-top">
                  <h4>{edu.degree}</h4>
                  {edu.grade && <span className="edu-grade">{edu.grade}</span>}
                </div>
                <h5>{edu.institution}</h5>
                <div className="edu-meta">
                  <span>{edu.location}</span>
                  <span>{edu.period}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="pub-group">
          <h3 className="pub-group-title">Achievements</h3>
          <div className="pub-cards">
            {config.achievements.map((achievement, index) => (
              <div key={index} className="achievement-card">
                <span className="achievement-icon">🏆</span>
                <p>{achievement}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="pub-group">
          <h3 className="pub-group-title">Certifications</h3>
          <div className="pub-cards">
            {config.certifications.map((cert, index) => (
              <div key={index} className="cert-card">
                <span className="cert-icon">📜</span>
                <p>{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Publications;
