import Image from "next/image";

/** ProjectGallery: freelance builds in browser frames; hover or focus lifts the shot. */
const ProjectGallery = ({ projects }) => (
  <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
    {projects.map((project) => (
      <li key={project.title} className="group">
        <div className="overflow-hidden rounded-xl border border-line bg-surface-2 transition-colors duration-300 group-hover:border-accent/50">
          <div aria-hidden className="flex gap-1.5 px-3 py-2.5">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-2 w-2 rounded-full bg-white/20 transition-colors group-hover:bg-accent" />
            ))}
          </div>
          <div className="overflow-hidden">
            <Image
              src={project.image}
              alt={`Screenshot from project: ${project.title}`}
              width={428}
              height={231}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
              className="w-full transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </div>
        </div>
        <p className="mt-4 text-sm text-white/65">
          {project.type} · {project.year}
        </p>
        <h3 className="mt-1 text-lg font-semibold">{project.title}</h3>
        <p className="mt-1 leading-relaxed text-white/70">{project.text}</p>
      </li>
    ))}
  </ul>
);

export default ProjectGallery;
