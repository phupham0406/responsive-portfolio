export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Projects</h2>

        <p>
          Below are some practice projects that I have worked on during my
          learning process. Each project focuses on layout structure, responsive
          behavior, and clean component organization.
        </p>

        <div className="project-grid">
          <div className="project-card">
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97"
              alt="Portfolio Project"
            />
            <div className="project-overlay">
              <h3>Responsive Portfolio</h3>
              <p>
                A personal portfolio website built with React and CSS, focusing
                on responsive layout and UI consistency.
              </p>
            </div>
          </div>

          <div className="project-card">
            <img
              src="https://images.unsplash.com/photo-1559028012-481c04fa702d"
              alt="Landing Page"
            />
            <div className="project-overlay">
              <h3>Landing Page UI</h3>
              <p>
                A modern landing page design practicing spacing, typography, and
                visual hierarchy.
              </p>
            </div>
          </div>

          <div className="project-card">
            <img
              src="https://images.unsplash.com/photo-1558655146-9f40138edfeb"
              alt="UI Components"
            />
            <div className="project-overlay">
              <h3>UI Components Demo</h3>
              <p>
                A collection of reusable UI components such as buttons, cards,
                and sections.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
