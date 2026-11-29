import { useParams } from 'react-router-dom';
import { Calendar, Clock, List, User } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ServiceCard } from '../components/ServiceCard';
import { CTABand } from '../components/CTABand';
import { BLOG_POSTS } from '../data/content';
import { SERVICES } from '../data/services';
import { NotFoundPage } from './NotFoundPage';

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const relatedServices = post.relatedServiceSlugs
    .map((sSlug) => SERVICES.find((s) => s.slug === sSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <PageHead title={post.title} description={post.excerpt.slice(0, 155)} />

      <Breadcrumb
        items={[
          { label: 'Blog', to: '/blog' },
          { label: post.title },
        ]}
      />

      <article className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl mb-10">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#12263F] mb-4">
            <span className="bg-[#B8382E] text-[#F7F3EA] uppercase tracking-wider font-bold px-2.5 py-1 rounded-sm">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <User className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
              {post.author} ({post.authorRole})
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#12263F] leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1F2937] leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Table of Contents Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-white border border-[#12263F]/20 rounded-sm p-6 shadow-sm">
            <div className="flex items-center gap-2 font-serif text-lg font-bold text-[#12263F] pb-3 mb-3 border-b border-[#12263F]/10">
              <List className="w-5 h-5 text-[#B8382E]" aria-hidden="true" />
              <span>Table of Contents</span>
            </div>
            <nav aria-label="Article table of contents">
              <ol className="space-y-2 text-sm">
                {post.sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="font-semibold text-[#12263F] hover:text-[#B8382E] hover:underline"
                    >
                      {sec.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          {/* Article Body */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-2 rounded-sm border border-[#12263F]/20 shadow-sm">
              <img
                src={post.image}
                alt={post.imageAlt}
                className="w-full aspect-[16/9] object-cover rounded-sm"
              />
            </div>

            {post.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="bg-white border border-[#12263F]/15 rounded-sm p-6 sm:p-8 shadow-sm">
                <h2 className="font-serif text-2xl font-bold text-[#12263F]">{sec.heading}</h2>
                <div className="mt-3 space-y-3 text-base text-[#1F2937] leading-relaxed">
                  {sec.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-4 space-y-2 pl-5 list-disc text-base text-[#1F2937]">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>

      {/* Related Services CTA */}
      <section className="bg-[#E6ECF2] border-t border-[#12263F]/15 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12263F] mb-6">
            Related Springfield Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((srv) => (
              <ServiceCard key={srv.slug} service={srv} />
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
