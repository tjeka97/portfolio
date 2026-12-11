import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Media from './Media'
import { categoryLabel, type Project } from '../data/projects'

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Link to={`/work/${project.id}`} data-cursor="VIEW" className="work-card group block">
      <div className="relative aspect-video overflow-hidden bg-lilac">
        <div className="h-full w-full transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.06]">
          <Media src={project.thumbnail} alt={project.title} seed={project.id} tone={index % 3 === 1 ? 'light' : 'dark'} />
        </div>
        {/* 퍼플 오버레이: 아래에서 위로 */}
        <div className="absolute inset-0 flex items-end justify-between bg-purple/90 p-[clamp(16px,2vw,28px)] text-white [clip-path:inset(100%_0_0_0)] transition-[clip-path] duration-700 ease-expo group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]">
          <p className="display max-w-[80%] fs-sub" style={{ lineHeight: 1.15 }}>{project.title}</p>
          <ArrowUpRight className="h-10 w-10 shrink-0" strokeWidth={1.5} aria-hidden />
        </div>
        {project.sample && <span className="label absolute left-3 top-3 bg-paper px-2 py-1 text-[11px] text-ink">Sample</span>}
      </div>

      <div className="mt-5 grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-2">
        <span className="mono text-[15px] text-purple">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="overflow-hidden">
          {/* 한글은 글자 높이가 커서 .display 기본 줄 높이(0.86)로는 윗부분이 잘림 → 줄 높이를 넉넉히.
              .display 가 Tailwind leading 유틸보다 우선하므로 style 로 지정 */}
          <span className="display block fs-sub tracking-[-0.035em] transition-transform duration-500 ease-expo group-hover:translate-x-2" style={{ lineHeight: 1.2 }}>{project.title}</span>
        </h3>
        <span className="mono text-[15px] text-gray">{project.year}</span>
        <p className="label col-start-2 text-[12px] text-gray">{categoryLabel(project.category)}</p>
        <p className="col-span-3 col-start-2 max-w-[46ch] text-[16px] leading-relaxed text-graphite">{project.description}</p>
      </div>
    </Link>
  )
}
