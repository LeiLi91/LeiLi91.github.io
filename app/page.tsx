const researchAreas = [
  {
    number: "01",
    title: "Federated Learning",
    description:
      "Efficient sparse and multi-task learning across distributed clients, with an emphasis on adaptive training and communication efficiency.",
  },
  {
    number: "02",
    title: "Efficient AI Systems",
    description:
      "Fast, accuracy-aware compression for large language models and tensor-native GPU codecs that reduce latency and energy use.",
  },
  {
    number: "03",
    title: "Mathematical Optimization",
    description:
      "Optimization methods for dynamic sparsity, min-max learning, and robust multi-task neural networks.",
  },
];

const publications = [
  {
    title:
      "NOVA: A Tensor-Native GPU Codec for Fast and Accuracy-Aware LLM Weight Compression",
    authors: "Lei Li, Haochen Yang, Ben Mechels, Tianyun Zhang, Caiwen Ding",
    venue:
      "IEEE International Symposium on High-Performance Computer Architecture (HPCA)",
    year: "2027",
    tags: ["Under review", "First author"],
  },
  {
    title:
      "DyFreeze: A Dynamic Parameter-Freezing Framework for Federated Sparse Training",
    authors: "Lei Li, Haochen Yang, Jiacheng Guo, Hongkai Yu, Minghai Qin, Tianyun Zhang",
    venue: "AAAI Conference on Artificial Intelligence",
    year: "2027",
    tags: ["Under review", "First author"],
  },
  {
    title:
      "FedSTA: Spatio-Temporal Alternation for Efficient Federated Multi-Task Learning",
    authors: "Lei Li, Haochen Yang, Jiacheng Guo, Hongkai Yu, Minghai Qin, Tianyun Zhang",
    venue: "IEEE Transactions on Circuits and Systems for Video Technology",
    year: "2026",
    tags: ["Journal", "First author"],
  },
  {
    title:
      "An Efficient and Accurate Dynamic Sparse Training Framework Based on Parameter Freezing",
    authors: "Lei Li, Haochen Yang, Jiacheng Guo, Hongkai Yu, Minghai Qin, Tianyun Zhang",
    venue: "AAAI Conference on Artificial Intelligence",
    year: "2025",
    tags: ["Conference", "First author"],
  },
  {
    title: "Task-Aware Federated Multi-Task Learning",
    authors: "Lei Li, Haochen Yang, Jiacheng Guo, Hongkai Yu, Minghai Qin, Tianyun Zhang",
    venue: "ACM Multimedia Asia",
    year: "2025",
    tags: ["Conference", "First author"],
  },
  {
    title:
      "Unsupervised Multi-Agent and Single-Agent Perception from Cooperative Views",
    authors:
      "Haochen Yang, Baolu Li, Lei Li, Delin Ren, Jiacheng Guo, Minghai Qin, Tianyun Zhang, Hongkai Yu",
    venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
    year: "2026",
    tags: ["Conference"],
  },
  {
    title:
      "DA3D: Domain-Aware Dynamic Adaptation for All-Weather Multimodal 3D Detection",
    authors: "Haochen Yang, Lei Li, Jiacheng Guo, Baolu Li, Minghai Qin, Hongkai Yu, Tianyun Zhang",
    venue: "ACM International Conference on Multimedia",
    year: "2025",
    tags: ["Co-first author"],
  },
  {
    title: "Robust Multi-Task Adversarial Attacks Using Min-Max Optimization",
    authors: "Jiacheng Guo, Lei Li, Haochen Yang, Baocheng Geng, Hongkai Yu, Minghai Qin, Tianyun Zhang",
    venue: "IEEE International Conference on Acoustics, Speech, and Signal Processing (ICASSP)",
    year: "2025",
    tags: ["Conference"],
  },
  {
    title:
      "A Min-Max Optimization Framework for Sparse Multi-Task Deep Neural Network",
    authors: "Jiacheng Guo, Lei Li, Huiming Sun, Minghai Qin, Hongkai Yu, Tianyun Zhang",
    venue: "Neurocomputing",
    year: "2025",
    tags: ["Journal"],
  },
  {
    title: "Stealthy Multi-Task Adversarial Attacks",
    authors: "Jiacheng Guo, Tianyun Zhang, Lei Li, Haochen Yang, Hongkai Yu, Minghai Qin",
    venue: "European Conference on Computer Vision (ECCV)",
    year: "2026",
    tags: ["Conference"],
  },
];

const education = [
  {
    school: "Cleveland State University",
    degree: "PhD Candidate in Computer Science",
    period: "2023 - Present",
    detail: "GPA 3.81/4.0 · Advisor: Dr. Tianyun Zhang",
  },
  {
    school: "Qingdao University",
    degree: "MS in Software Engineering",
    period: "2021 - 2023",
    detail: "GPA 3.81/4.0 · Advisor: Dr. Min Gan",
  },
  {
    school: "University of Jinan",
    degree: "BS in Information and Computing Sciences",
    period: "2016 - 2020",
    detail: "Advanced algebra, mathematical analysis, and discrete mathematics",
  },
];

const awards = [
  {
    name: "Second-Class Scholarship for Outstanding Academic Achievement",
    year: "2022",
  },
  {
    name: "Third Prize, Blue Bridge Cup C/C++ B Group",
    year: "2019",
  },
  {
    name: "Second Provincial Prize, National Mathematical Contest in Modeling",
    year: "2018",
  },
];

export default function Home() {
  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Lei Li, home">
          LL<span aria-hidden="true">.</span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href="#background">Background</a>
          <a className="nav-contact" href="mailto:l.li15@vikes.csuohio.edu">
            Contact <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">PhD Candidate · Computer Science</p>
            <h1 id="hero-title">Lei Li<span aria-hidden="true">.</span></h1>
            <p className="hero-lead">
              I study efficient and adaptive machine learning, from federated
              sparse training to accuracy-aware LLM compression.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="mailto:l.li15@vikes.csuohio.edu">
                Get in touch <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-secondary" href="#publications">
                View publications <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <aside className="hero-card" aria-label="Current position and research summary">
            <div className="availability-line">
              <span className="status-dot" aria-hidden="true" />
              Cleveland, Ohio
            </div>
            <div className="fact">
              <p className="fact-label">Currently</p>
              <p>PhD Candidate at Cleveland State University</p>
            </div>
            <div className="fact">
              <p className="fact-label">Research</p>
              <p>Federated learning, deep learning, and mathematical optimization</p>
            </div>
            <div className="fact">
              <p className="fact-label">Recent work</p>
              <p>Fast, tensor-native compression for large language models</p>
            </div>
          </aside>
        </section>

        <section className="section" id="research" aria-labelledby="research-title">
          <div className="section-heading">
            <p className="section-kicker">01 / Research</p>
            <div>
              <h2 id="research-title">Building learning systems that do more with less.</h2>
              <p className="section-intro">
                My work connects algorithm design with efficient AI systems,
                focusing on methods that are adaptive, robust, and practical to deploy.
              </p>
            </div>
          </div>

          <div className="research-grid">
            {researchAreas.map((area) => (
              <article className="research-card" key={area.number}>
                <p className="card-number">{area.number}</p>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="publications" aria-labelledby="publications-title">
          <div className="section-heading">
            <p className="section-kicker">02 / Publications</p>
            <div>
              <h2 id="publications-title">Research across efficient learning and perception.</h2>
              <p className="section-intro">
                Selected journal and conference work spanning federated learning,
                sparse training, model compression, optimization, and multimodal perception.
              </p>
            </div>
          </div>

          <ol className="publication-list">
            {publications.map((publication, index) => (
              <li className="publication-item" key={publication.title}>
                <p className="publication-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <div className="publication-copy">
                  <h3>{publication.title}</h3>
                  <p className="publication-authors">{publication.authors}</p>
                  <p className="publication-venue">
                    {publication.venue}, {publication.year}
                  </p>
                </div>
                <div className="publication-tags" aria-label="Publication details">
                  {publication.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section" id="background" aria-labelledby="background-title">
          <div className="section-heading compact-heading">
            <p className="section-kicker">03 / Background</p>
            <h2 id="background-title">Experience shaped by research and mathematics.</h2>
          </div>

          <div className="background-grid">
            <div className="background-column">
              <p className="column-label">Experience</p>
              <article className="timeline-item featured-item">
                <div className="timeline-topline">
                  <h3>University of Minnesota, Twin Cities</h3>
                  <time>May - Aug 2026</time>
                </div>
                <p className="timeline-role">Research Intern · Minneapolis, Minnesota</p>
                <p>
                  Developed NOVA, a tensor-native GPU codec for efficient LLM
                  checkpoint compression, under the supervision of Prof. Caiwen Ding.
                  The work combines prediction, transform coding, Hessian-guided
                  optimization, and residual repair to reduce latency and energy use.
                </p>
              </article>

              <p className="column-label secondary-label">Selected awards</p>
              <div className="award-list">
                {awards.map((award) => (
                  <div className="award-item" key={award.name}>
                    <p>{award.name}</p>
                    <time>{award.year}</time>
                  </div>
                ))}
              </div>
            </div>

            <div className="background-column">
              <p className="column-label">Education</p>
              <div className="education-list">
                {education.map((item) => (
                  <article className="timeline-item" key={item.school}>
                    <div className="timeline-topline">
                      <h3>{item.school}</h3>
                      <time>{item.period}</time>
                    </div>
                    <p className="timeline-role">{item.degree}</p>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>

              <div className="skills-block">
                <p className="column-label">Tools &amp; interests</p>
                <p className="skill-line">Python · PyTorch · C++ · MATLAB</p>
                <p>
                  Outside research, I enjoy running, fitness, and long-distance
                  hiking, including multiple 60 km hikes around Mount Tai.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <p className="section-kicker light-kicker">04 / Contact</p>
            <h2 id="contact-title">Let&apos;s talk about efficient and collaborative AI.</h2>
            <p>
              For research conversations and collaborations, the best way to
              reach me is by email.
            </p>
            <a className="contact-link" href="mailto:l.li15@vikes.csuohio.edu">
              l.li15@vikes.csuohio.edu <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Lei Li · Cleveland State University</p>
        <p>© 2026</p>
      </footer>
    </div>
  );
}
