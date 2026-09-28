import { Link } from 'react-router-dom';
import ExternalLinkIcon from '../common/ExternalLinkIcon.jsx';
import ImageWithFallback from '../common/ImageWithFallback.jsx';
import TagList from '../common/TagList.jsx';

function ProjectCard({ project, showImage = false }) {
  return (
    <article className="small-project">
      {showImage && (
        <Link to={`/projects/${project.slug}`} className="block">
          <ImageWithFallback
            src={project.thumbnail || project.coverImage}
            alt={`${project.title} preview`}
            label={project.title}
            className="mb-5 aspect-[16/10] thumbnail-frame"
            imgClassName="project-thumbnail-image"
            width="480"
            height="300"
          />
        </Link>
      )}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="meta">
            {[project.year, project.category].filter(Boolean).join(' · ')}
          </p>
          <h3>
            <Link to={`/projects/${project.slug}`} className="group-title">
              {project.title}
              <ExternalLinkIcon />
            </Link>
          </h3>
        </div>
      </div>
      <p className="project-card-summary mt-3 text-sm leading-relaxed text-secondary">{project.summary}</p>
      <TagList tags={project.stack?.slice(0, 4)} className="mt-auto pt-4" />
    </article>
  );
}

export default ProjectCard;
