import Nav from './components/Nav'
import Hero from './components/Hero'
import Section from './components/Section'
import ProjectCard from './components/ProjectCard'
import Entry from './components/Entry'
import Education from './components/Education'
import Timeline from './components/Timeline'
import Footer from './components/Footer'
import LightboxProvider from './components/Lightbox'
import CommonAppDrafts from './components/CommonAppDrafts'
import NoIndex from './components/NoIndex'
import { activities, commonAppOrder, projects, sections, unlisted } from './portfolioData'
import { workingView } from './viewMode'
import './App.css'

const byId = Object.fromEntries(activities.map((a) => [a.id, a]))
const sectionMeta = Object.fromEntries(sections.map((s) => [s.id, s]))

// Activities for a section, in the order they appear in the Common App.
function entriesFor(sectionId) {
  return commonAppOrder.map((id) => byId[id]).filter((a) => a?.section === sectionId)
}

// Media belongs to the activity; a project shows its activity's media, except
// a text-only project (no cover), whose activity is already shown by another.
function mediaFor(project) {
  return project.cover ? (byId[project.activityId]?.media ?? []) : []
}

const NAV = [
  { id: 'engineering', label: 'Engineering' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'community', label: 'Community' },
  { id: 'education', label: 'Education' },
  { id: 'timeline', label: 'Timeline' },
]

export default function App() {
  const navLinks = workingView ? [...NAV, { id: 'common-app', label: 'Common App' }] : NAV
  let index = 0

  return (
    <LightboxProvider>
      {unlisted ? <NoIndex /> : null}
      <a className="skip" href="#engineering">
        Skip to content
      </a>

      <Nav links={navLinks} />

      {workingView ? (
        <p className="working-note" role="status">
          <strong>Working view.</strong> The Common App section and the notes on what is missing are
          shown at the bottom. Drop <code>?form</code> from the address for the version colleges see.
        </p>
      ) : null}

      <Hero />

      <main>
        <Section
          id="engineering"
          index={++index}
          heading={sectionMeta.engineering.heading}
          intro="What I have designed, built and programmed: a competition robot, a rover at UT Austin, and the software I wrote there."
        >
          <div className="projects">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} media={mediaFor(project)} />
            ))}
          </div>
        </Section>

        <Section
          id="leadership"
          index={++index}
          heading={sectionMeta.leadership.heading}
          intro="Two basketball teams I captain, the newscast I co-founded, and Model UN."
        >
          <div className="entries">
            {entriesFor('leadership').map((a) => (
              <Entry key={a.id} activity={a} />
            ))}
          </div>
        </Section>

        <Section
          id="community"
          index={++index}
          heading={sectionMeta.community.heading}
          intro="Four years of weekly tutoring in Medellín, and my share of the family ranch."
        >
          <div className="entries">
            {entriesFor('community').map((a) => (
              <Entry key={a.id} activity={a} />
            ))}
          </div>
        </Section>

        <Section id="education" index={++index} heading="Education and honors">
          <Education />
        </Section>

        <Section id="more" index={++index} heading={sectionMeta.more.heading}>
          <div className="entries">
            {entriesFor('more').map((a) => (
              <Entry key={a.id} activity={a} />
            ))}
          </div>
        </Section>

        <Section id="timeline" index={++index} heading="Timeline" intro="The same story in order. Each line links to the full entry above.">
          <Timeline />
        </Section>

        {workingView ? (
          <Section
            id="common-app"
            index={++index}
            heading="Common App entries"
            intro="Exactly what goes in the form, in the order it is listed there. Only visible with ?form."
            className="section-working"
          >
            <CommonAppDrafts />
          </Section>
        ) : null}
      </main>

      <Footer />
    </LightboxProvider>
  )
}
