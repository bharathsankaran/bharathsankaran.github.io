import { courses, skills, study, work } from '../content.js'

const List = ({ items }) => (
  <ul>
    {items.map((text) => (
      <li key={text}>{text}</li>
    ))}
  </ul>
)

export function Skills() {
  return (
    <section id="skills">
      <div className="in sec head">
        <h2>Skills</h2>
      </div>
      <dl className="rows">
        {skills.map(([name, list]) => (
          <div key={name}>
            <div className="in">
              <dt>{name}</dt>
              <dd>{list}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience">
      <div className="in sec">
        <h2>Experience and education</h2>
        <div className="life">
          <div>
            <h3>{work.title}</h3>
            <p>{work.when}</p>
            <List items={work.points} />
          </div>
          <div>
            <h3>{study.title}</h3>
            <p>{study.text}</p>
            <h3>Courses on LinkedIn Learning</h3>
            <List items={courses} />
          </div>
        </div>
      </div>
    </section>
  )
}
