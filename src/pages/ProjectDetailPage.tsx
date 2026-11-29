import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, MapPin, Tag } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { FadeIn } from '../components/FadeIn';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { ReviewCard } from '../components/ReviewCard';
import { ProjectCard } from '../components/ProjectCard';
import { CTABand } from '../components/CTABand';
import { PROJECTS } from '../data/projects';
import { REVIEWS } from '../data/reviews';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const customerReview = REVIEWS.find((r) => r.id === project.reviewId) || REVIEWS[0];
  const relatedProjects = project.relatedSlugs
    .map((relSlug) => PROJECTS.find((p) => p.slug === relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 3);

  return (
    <>
      <PageHead
        title={project.title}
        description={`${project.title} in ${project.city}, ${project.state}. ${project.summary}`}
      />

      <Breadcrumb
        items={[
          { label: 'Projects', to: '/projects' },
          { label: project.title },
        ]}
      />

      {/* Project Header & Before/After Slider */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 bg-[#12263F] text-[#F7F3EA] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm">
              <MapPin className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
              {project.city}, {project.state}
            </span>
            <Link
              to={`/services/${project.serviceSlug}`}
              className="inline-flex items-center gap-1.5 bg-[#E6ECF2] text-[#12263F] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm hover:bg-[#B8382E] hover:text-[#F7F3EA] transition-colors"
            >
              <Tag className="w-3.5 h-3.5" aria-hidden="true" />
              {project.serviceName}
            </Link>
            <span className="inline-flex items-center gap-1.5 bg-white border border-[#12263F]/20 text-[#12263F] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm">
              <Clock className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
              Timeline: {project.timeline}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#12263F] leading-tight">
            {project.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1F2937] leading-relaxed">
            {project.summary}
          </p>
        </div>

        <BeforeAfterSlider
          beforeImage={project.beforeImage}
          beforeAlt={project.beforeAlt}
          afterImage={project.afterImage}
          afterAlt={project.afterAlt}
        />
      </section>

      {/* Challenge, What We Did, Specs Table */}
      <FadeIn>
        <section className="bg-white border-y border-[#12263F]/15 py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#12263F] pb-2 border-b border-[#12263F]/10">
                  The Challenge
                </h2>
                <p className="mt-4 text-base text-[#1F2937] leading-relaxed">{project.challenge}</p>
              </div>

              <div>
                <h2 className="font-serif text-2xl font-bold text-[#12263F] pb-2 border-b border-[#12263F]/10">
                  What We Did
                </h2>
                <ul className="mt-4 space-y-3">
                  {project.whatWeDid.map((step) => (
                    <li key={step} className="flex items-start gap-3 text-base text-[#1F2937]">
                      <CheckCircle2 className="w-5 h-5 text-[#B8382E] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#F7F3EA] border border-[#12263F]/20 rounded-sm overflow-hidden">
                <div className="bg-[#12263F] text-[#F7F3EA] px-5 py-3.5 flex items-center justify-between">
                  <h2 className="font-serif text-lg font-bold text-[#F7F3EA]">
                    Materials &amp; Specs
                  </h2>
                  <span className="text-xs font-bold uppercase tracking-wider bg-[#B8382E] px-2.5 py-0.5 rounded-sm">
                    {project.timeline}
                  </span>
                </div>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-[#12263F]/10">
                    {project.specs.map((spec) => (
                      <tr key={spec.label}>
                        <th scope="row" className="text-left font-bold text-[#12263F] px-5 py-3 w-2/5 align-top">
                          {spec.label}
                        </th>
                        <td className="px-5 py-3 text-[#1F2937]">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h2 className="font-serif text-xl font-bold text-[#12263F] mb-3">
                  Homeowner Review
                </h2>
                <ReviewCard review={customerReview} />
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Related Projects (3) */}
      <FadeIn>
        <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-[#12263F] mb-8">
            Related Local Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((rel) => (
              <ProjectCard key={rel.slug} project={rel} />
            ))}
          </div>
        </section>
      </FadeIn>

      <CTABand
        title={`Planning ${project.serviceName} in ${project.city}?`}
        description="Get a free, no-pressure inspection and written options from Harbor & Hale."
      />
    </>
  );
}
