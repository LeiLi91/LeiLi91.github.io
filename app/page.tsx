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
    url: "https://doi.org/10.1109/TCSVT.2026.3681239",
    authors: "Lei Li, Haochen Yang, Jiacheng Guo, Hongkai Yu, Minghai Qin, Tianyun Zhang",
    venue: "IEEE Transactions on Circuits and Systems for Video Technology",
    year: "2026",
    tags: ["Journal", "First author"],
  },
  {
    title:
      "An Efficient and Accurate Dynamic Sparse Training Framework Based on Parameter Freezing",
    url: "https://ojs.aaai.org/index.php/AAAI/article/view/34019",
    authors: "Lei Li, Haochen Yang, Jiacheng Guo, Hongkai Yu, Minghai Qin, Tianyun Zhang",
    venue: "AAAI Conference on Artificial Intelligence",
    year: "2025",
    tags: ["Conference", "First author"],
  },
  {
    title: "Task-Aware Federated Multi-Task Learning",
    url: "https://doi.org/10.1145/3743093.3771067",
    authors: "Lei Li, Haochen Yang, Jiacheng Guo, Hongkai Yu, Minghai Qin, Tianyun Zhang",
    venue: "ACM Multimedia Asia",
    year: "2025",
    tags: ["Conference", "First author"],
  },
  {
    title:
      "Unsupervised Multi-Agent and Single-Agent Perception from Cooperative Views",
    url: "https://openaccess.thecvf.com/content/CVPR2026/html/Yang_Unsupervised_Multi-agent_and_Single-agent_Perception_from_Cooperative_Views_CVPR_2026_paper.html",
    authors:
      "Haochen Yang, Baolu Li, Lei Li, Delin Ren, Jiacheng Guo, Minghai Qin, Tianyun Zhang, Hongkai Yu",
    venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)",
    year: "2026",
    tags: ["Conference"],
  },
  {
    title:
      "DA3D: Domain-Aware Dynamic Adaptation for All-Weather Multimodal 3D Detection",
    url: "https://doi.org/10.1145/3746027.3755708",
    authors: "Haochen Yang, Lei Li, Jiacheng Guo, Baolu Li, Minghai Qin, Hongkai Yu, Tianyun Zhang",
    venue: "ACM International Conference on Multimedia",
    year: "2025",
    tags: ["Co-first author"],
  },
  {
    title: "Robust Multi-Task Adversarial Attacks Using Min-Max Optimization",
    url: "https://doi.org/10.1109/ICASSP49660.2025.10888541",
    authors: "Jiacheng Guo, Lei Li, Haochen Yang, Baocheng Geng, Hongkai Yu, Minghai Qin, Tianyun Zhang",
    venue: "IEEE International Conference on Acoustics, Speech, and Signal Processing (ICASSP)",
    year: "2025",
    tags: ["Conference"],
  },
  {
    title:
      "A Min-Max Optimization Framework for Sparse Multi-Task Deep Neural Network",
    url: "https://doi.org/10.1016/j.neucom.2025.130865",
    authors: "Jiacheng Guo, Lei Li, Huiming Sun, Minghai Qin, Hongkai Yu, Tianyun Zhang",
    venue: "Neurocomputing",
    year: "2025",
    tags: ["Journal"],
  },
  {
    title: "Stealthy Multi-Task Adversarial Attacks",
    url: "https://arxiv.org/abs/2411.17936",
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

export default function Home() {
  return (
    <div className="site-shell" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Lei Li, home">
            Lei Li
          </a>
          <nav className="site-nav" aria-label="Primary navigation">
            <a href="#research">Research</a>
            <a href="#publications">Publications</a>
            <a href="#background">Background</a>
          </nav>
          <details className="mobile-navigation">
            <summary aria-label="Open navigation">
              <span aria-hidden="true">☰</span>
            </summary>
            <div>
              <a href="#research">Research</a>
              <a href="#publications">Publications</a>
              <a href="#background">Background</a>
            </div>
          </details>
        </div>
      </header>

      <main className="page-layout" id="main">
        <aside className="profile-sidebar" aria-label="Profile">
          <div className="profile-avatar" aria-hidden="true">LL</div>
          <div className="profile-summary">
            <p className="profile-name">Lei Li</p>
            <p>PhD Candidate at Cleveland State University</p>
          </div>
          <a className="profile-email-button" href="mailto:l.li15@vikes.csuohio.edu">
            Email
          </a>
          <ul className="profile-meta">
            <li><span aria-hidden="true">●</span> Cleveland, Ohio</li>
            <li><span aria-hidden="true">◆</span> Cleveland State University</li>
            <li>
              <a href="mailto:l.li15@vikes.csuohio.edu">
                <span aria-hidden="true">✉</span> Email
              </a>
            </li>
            <li>
              <a href="https://github.com/LeiLi91">
                <span aria-hidden="true">⌘</span> GitHub
              </a>
            </li>
          </ul>
        </aside>

        <article className="content-column">
          <section className="intro-section" aria-labelledby="hero-title">
            <h1 id="hero-title">Lei Li</h1>
            <h2>About Me</h2>
            <p>
              I&apos;m a PhD Candidate in Computer Science at <strong>Cleveland State University</strong>.
            </p>
            <p>
              My work connects algorithm design with efficient AI systems, focusing on methods that
              are adaptive, robust, and practical to deploy. My recent work explores fast,
              tensor-native compression for large language models.
            </p>
          </section>

          <section className="content-section" id="research" aria-labelledby="research-title">
            <h2 id="research-title">Research Interests</h2>
            <p>
              My research focuses on federated learning, efficient AI systems, and mathematical
              optimization, with emphasis on:
            </p>
            <ul className="research-list">
              {researchAreas.map((area) => (
                <li key={area.number}>
                  <strong>{area.title}</strong>
                  <span>{area.description}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="content-section" id="publications" aria-labelledby="publications-title">
            <h2 id="publications-title">Publications</h2>
            <p>
              Selected journal and conference work spanning federated learning, sparse training,
              model compression, optimization, and multimodal perception.
            </p>
            <ol className="publication-list">
            {publications.map((publication, index) => (
              <li className="publication-item" key={publication.title}>
                <div className="publication-copy">
                  <h3>
                    {publication.url ? (
                      <a
                        className="publication-title-link"
                        href={publication.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {publication.title}
                      </a>
                    ) : (
                      publication.title
                    )}
                  </h3>
                  <p className="publication-authors">{publication.authors}</p>
                  <p className="publication-venue">
                    {publication.venue}, {publication.year}
                  </p>
                </div>
                <div className="publication-tags" aria-label="Publication details">
                  <span className="publication-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {publication.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </li>
            ))}
            </ol>
          </section>

          <section className="content-section" id="background" aria-labelledby="background-title">
            <h2 id="background-title">Background</h2>
            <div className="background-block">
              <h3>Experience</h3>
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
            </div>

            <div className="background-block">
              <h3>Education</h3>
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
            </div>
          </section>

          <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
            <h2 id="contact-title">Contact</h2>
            <p>
              For research conversations and collaborations, the best way to reach me is by email.
            </p>
            <a className="contact-link" href="mailto:l.li15@vikes.csuohio.edu">
              l.li15@vikes.csuohio.edu
            </a>
          </section>
        </article>
      </main>

      <footer className="site-footer">
        <p>© 2026 Lei Li</p>
      </footer>
    </div>
  );
}
