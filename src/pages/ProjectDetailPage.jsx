import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getProjectBySlug, getProjectNeighbors } from '../data/projects.js';
import ExternalLinkIcon from '../components/common/ExternalLinkIcon.jsx';
import ImageWithFallback from '../components/common/ImageWithFallback.jsx';
import TagList from '../components/common/TagList.jsx';
import Footer from '../components/layout/Footer.jsx';
import PageTitle from '../components/layout/PageTitle.jsx';
import ProjectGallery from '../components/projects/ProjectGallery.jsx';
import ProjectNavigation from '../components/projects/ProjectNavigation.jsx';
import ProjectDetailSection from '../components/projects/ProjectDetailSection.jsx';

function ProjectNotFound() {
  return (
    <>
      <PageTitle title="Project Not Found" />
      <main id="main-content" className="page-shell not-found">
        <p className="meta">Missing project</p>
        <h1>That project is not in the archive.</h1>
        <p className="text-secondary">The URL may be outdated, or the project may not have been added yet.</p>
        <Link to="/projects" className="primary-link">
          View project archive
        </Link>
      </main>
    </>
  );
}

function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <ProjectNotFound />;

  const { previous, next } = getProjectNeighbors(project.slug);
  const details = [
    ['Role', project.role],
    ['Client', project.client],
  ].filter(([, value]) => value);

  return (
    <>
      <PageTitle title={project.title} description={`${project.summary} Role: ${project.role}.`} />
      <main id="main-content" className="page-shell detail-page">
        <Link to="/projects" className="back-link">
          <ArrowLeft size={18} aria-hidden="true" /> Back to projects
        </Link>

        <header className="detail-hero">
          <p className="meta">
            {[project.year, project.category].filter(Boolean).join(' · ')}
          </p>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <dl className="project-facts mt-6" aria-label="Project facts">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {project.stack?.length > 0 && (
            <div className="mt-6">
              <h2 className="meta mb-3">Technology</h2>
              <TagList tags={project.stack} />
            </div>
          )}
          {project.liveUrl && (
            <div className="detail-actions">
              <a href={project.liveUrl} className="primary-link" target="_blank" rel="noopener noreferrer">
                Live Website <ExternalLinkIcon />
              </a>
            </div>
          )}
        </header>

        <ImageWithFallback
          src={project.coverImage}
          alt={`${project.title} cover image`}
          label={project.title}
          className="detail-cover"
          width="1280"
          height="760"
          imgClassName="detail-cover-image"
          loading="eager"
        />

        <ProjectDetailSection title="Overview" paragraphs={project.description} />
        <ProjectDetailSection title="What I Worked On" items={project.responsibilities} />
        <ProjectDetailSection title="Implementation Highlights" items={project.highlights} />
        <ProjectDetailSection title="Challenge" paragraphs={project.challenge} />
        <ProjectDetailSection title="Approach" paragraphs={project.approach} />

        <section className="detail-section single">
          <h2>Screenshot Gallery</h2>
          <ProjectGallery screenshots={project.screenshots} />
        </section>

        <ProjectDetailSection title="Outcome" items={project.outcome} />

        <ProjectNavigation previous={previous} next={next} />
        <Footer />
      </main>
    </>
  );
}

export default ProjectDetailPage;
