import { certifications, education, skillGroups } from '../data/config'

export default function About() {
  const [degree, school] = education
  return (
    <section className="about" id="about" aria-labelledby="about-h">
      <h2 id="about-h">Tools and studies</h2>
      <dl className="tools">
        {skillGroups.map((g) => (
          <div key={g.title}>
            <dt>{g.title}</dt>
            <dd>{g.items.map((t) => t.name).join(', ')}</dd>
          </div>
        ))}
      </dl>
      <div className="studies">
        <div>
          <h3>{degree.degree}</h3>
          <p>{degree.institution}<br />{degree.detail}<br />{degree.result}</p>
        </div>
        <div>
          <h3>{school.degree}</h3>
          <p>{school.institution}<br />{school.result}</p>
        </div>
        {certifications.map((c) => (
          <div key={c.name}>
            <h3>{c.name}</h3>
            <p>{c.note}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
