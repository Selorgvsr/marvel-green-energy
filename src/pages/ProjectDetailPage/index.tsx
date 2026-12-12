import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findProject } from '@/constants/portfolio';
import { PROJECT_DETAILS } from '@/constants/projectDetails';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { cn } from '@/utils/cn';
import NotFoundPage from '@/pages/NotFoundPage';
import { buildProjectView, PARTNER_SLOTS, type FigureView, type StoryView } from './view';
import styles from './ProjectDetailPage.module.css';

function ProjectFigure({ photo, alt, video }: { photo: FigureView; alt: string; video?: boolean }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.figureMedia}>
        <img src={photo.src} alt={alt} loading="lazy" decoding="async" />
        {video && (
          <div className={styles.videoOverlay}>
            <span className={styles.videoPill}>
              <span aria-hidden="true" className={styles.play} />
              [Add project video]
            </span>
          </div>
        )}
      </div>
      <div className={styles.figureFoot}>
        <span aria-hidden="true" className={styles.figureRule} />
        {photo.real && <figcaption className={styles.caption}>{photo.caption}</figcaption>}
      </div>
    </figure>
  );
}

function Story({ story }: { story: StoryView }) {
  return (
    <div className={styles.storyText}>
      <h3 className={styles.storyTitle}>{story.title}</h3>
      <span aria-hidden="true" className={styles.storyRule} />
      {story.paragraphs.map((text) => (
        <p key={text} className={styles.storyParagraph}>
          {text}
        </p>
      ))}
    </div>
  );
}

/** A project's own page, opened from the Projects list and the project cards. */
export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = findProject(slug);
  const detail = project ? PROJECT_DETAILS[project.slug] : undefined;
  const view = useMemo(() => (project && detail ? buildProjectView(project, detail) : null), [project, detail]);
  useDocumentTitle(project ? `${project.name} — Projects` : 'Page not found');

  if (!project || !detail || !view) return <NotFoundPage />;

  return (
    <>
      <section className={styles.hero}>
        <img src={view.heroImage} alt={project.name} className={styles.heroImage} decoding="async" />
        <div aria-hidden="true" className={styles.heroShade} />
        <div className={styles.heroInner}>
          <span aria-hidden="true" className={styles.heroRule} />
          <h1 className={styles.heroTitle}>{project.name}</h1>
        </div>
      </section>

      <section className={cn(styles.band, styles.about)}>
        <div className={cn(styles.inner, styles.aboutRow)}>
          <div className={styles.aboutText}>
            <h2 className={styles.title}>About {project.name}</h2>
            <span className={styles.place}>
              <span aria-hidden="true" className={styles.placeRing} />
              {view.place}
            </span>
            <p className={styles.intro}>{detail.intro}</p>
            <dl className={styles.stats}>
              {view.stats.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <span aria-hidden="true" className={cn(styles.shape, styles[stat.shape])} />
                  <dt className={styles.statLabel}>{stat.label}</dt>
                  <dd className={styles.statValue}>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={styles.aboutMedia}>
            <ProjectFigure photo={view.photos[0]} alt={project.name} />
          </div>
        </div>
      </section>

      <section className={cn(styles.band, styles.partners)}>
        <div className={cn(styles.inner, styles.centered)}>
          <h2 className={styles.title}>In Partnership With</h2>
          <ul className={styles.partnerSlots}>
            {PARTNER_SLOTS.map((slot) => (
              <li key={slot} className={styles.partnerSlot}>
                {slot}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={cn(styles.band, styles.story)}>
        <div className={cn(styles.inner, styles.storyStack)}>
          <div className={styles.storyRow}>
            <div className={styles.storyMedia}>
              <ProjectFigure photo={view.photos[1]} alt={project.name} video />
            </div>
            <Story story={view.stories[0]} />
          </div>
          <div className={cn(styles.storyRow, styles.storyRowReverse)}>
            <Story story={view.stories[1]} />
            <div className={styles.storyMedia}>
              <ProjectFigure photo={view.photos[2]} alt={project.name} />
            </div>
          </div>
        </div>
      </section>

      <section className={cn(styles.band, styles.reads)}>
        <div className={cn(styles.inner, styles.centered)}>
          <h2 className={styles.title}>Featured Stories</h2>
          <div className={styles.readGrid}>
            {view.reads.map((read) => (
              <Link key={read.title} to={read.to} className={styles.read}>
                <div className={styles.readMedia}>
                  <img src={read.image} alt="" loading="lazy" decoding="async" />
                  <span aria-hidden="true" className={styles.readArrow}>
                    →
                  </span>
                </div>
                <span className={styles.readTitle}>{read.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
