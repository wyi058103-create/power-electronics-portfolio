import {
  experience,
  links,
  profile,
  projects,
  skillLevels,
  skills,
  strengths,
} from './profileData.js'

function SectionHeader({ eyebrow, title }) {
  return (
    <div className="section-header">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  )
}

function App() {
  return (
    <main className="page-shell">
      <nav className="top-nav" aria-label="主导航">
        <a className="brand-mark" href="#top" aria-label="返回首页">
          {profile.name.slice(0, 1)}
        </a>
        <div className="nav-links">
          <a href="#about">简介</a>
          <a href="#projects">项目</a>
          <a href="#contact">联系</a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="hero-copy">
          <p className="kicker">{profile.availability}</p>
          <h1>
            {profile.name}
            <span>{profile.role}</span>
          </h1>
          <p className="hero-summary">{profile.summary}</p>
          <div className="hero-actions" aria-label="主要操作">
            <a className="button primary" href="#contact">
              联系我
            </a>
            <a className="button secondary" href="#projects">
              查看项目
            </a>
          </div>
        </div>

        <aside className="editorial-panel" aria-label="个人主页视觉摘要">
          <div className="power-visual-layer" aria-hidden="true">
            <span className="component-label mosfet">MOSFET</span>
            <span className="component-label flyback">Flyback Transformer</span>
            <span className="component-label llc">LLC Resonant Tank</span>
            <span className="component-label buck">Buck Converter Waveform</span>
            <span className="component-label pcb">PCB Layout</span>
            <span className="pcb-trace trace-a" />
            <span className="pcb-trace trace-b" />
            <span className="pcb-trace trace-c" />
            <span className="scope-wave wave-a" />
            <span className="scope-wave wave-b" />
          </div>
          <div className="panel-index">ENGINEERING / SMPS</div>
          <div className="portrait-placeholder engineering-board">
            <div className="board-heading">
              <span>Power Electronics</span>
              <small>SMPS DESIGN SYSTEM</small>
            </div>
            <div className="board-module module-mosfet">MOSFET</div>
            <div className="board-module module-flyback">Flyback Transformer</div>
            <div className="board-module module-llc">LLC Tank</div>
            <div className="board-module module-buck">Buck Waveform</div>
            <div className="board-waveform" aria-hidden="true" />
          </div>
          <p>{profile.heroNote}</p>
          <dl>
            <div>
              <dt>Base</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>SMPS Design</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section id="about" className="section about-grid">
        <SectionHeader eyebrow="Profile" title="把电源拓扑做得高效、稳定、可靠。" />
        <div className="about-content">
          <p>
            这是一个可替换的职业摘要区域：用于说明你的电源设计经验、主要拓扑方向、仿真调试能力和求职目标。
            第一版保留工程化表达，方便后续替换为真实项目参数与测试结果。
          </p>
          <div className="strength-list">
            {strengths.map((item) => (
              <article key={item}>
                <span />
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section skills-section">
        <SectionHeader eyebrow="Skills" title="技术与协作能力" />
        <div className="skill-levels" aria-label="技能熟练度">
          {skillLevels.map((skill) => (
            <article className="skill-meter" key={skill.name}>
              <div className="skill-meter-header">
                <h3>{skill.name}</h3>
                <span>{skill.level}%</span>
              </div>
              <div
                className="meter-track"
                aria-label={`${skill.name} ${skill.level}%`}
                role="img"
              >
                <span style={{ width: `${skill.level}%` }} />
              </div>
            </article>
          ))}
        </div>
        <div className="skill-grid">
          {skills.map((group) => (
            <article className="skill-card" key={group.title}>
              <h3>{group.title}</h3>
              <div className="tag-row">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <SectionHeader eyebrow="Selected Work" title="开关电源项目展示" />
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className={`project-visual visual-${index + 1}`} aria-hidden="true">
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="project-body">
                <p>{project.topology}</p>
                <h3>{project.title}</h3>
                <div className="project-specs">
                  <div>
                    <span>输入输出参数</span>
                    <ul>
                      {project.parameters.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span>效率</span>
                    <strong>{project.efficiency}</strong>
                  </div>
                  <div>
                    <span>关键器件</span>
                    <p>{project.keyDevices.join(' / ')}</p>
                  </div>
                </div>
                <div className="tag-row">
                  {project.tools.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section timeline-section">
        <SectionHeader eyebrow="Experience" title="经历时间线" />
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={`${item.period}-${item.title}`}>
              <time>{item.period}</time>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div>
          <p className="kicker">Contact</p>
          <h2>让每一瓦功率都发挥最大价值</h2>
        </div>
        <div className="contact-list">
          {links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              <span>{link.label}</span>
              <strong>{link.value}</strong>
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
