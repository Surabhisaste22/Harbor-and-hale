import { useParams } from 'react-router-dom';
import { BookOpen, List } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { ServiceCard } from '../components/ServiceCard';
import { CTABand } from '../components/CTABand';
import { LEARN_ARTICLES } from '../data/content';
import { SERVICES } from '../data/services';
import { NotFoundPage } from './NotFoundPage';

export function LearnArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = LEARN_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedServices = article.relatedServiceSlugs
    .map((sSlug) => SERVICES.find((s) => s.slug === sSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <PageHead title={article.title} description={article.intro} />

      <Breadcrumb
        items={[
          { label: 'Homeowner Guides', to: '/blog' },
          { label: article.title },
        ]}
      />

      <article className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-1.5 bg-[#12263F] text-[#F7F3EA] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-sm mb-4">
            <BookOpen className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
            {article.readTime}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-[#12263F] leading-tight">
            {article.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#1F2937] leading-relaxed">
            {article.intro}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <aside className="lg:col-span-4 bg-white border border-[#12263F]/20 rounded-sm p-6 shadow-sm">
            <div className="flex items-center gap-2 font-serif text-lg font-bold text-[#12263F] pb-3 mb-3 border-b border-[#12263F]/10">
              <List className="w-5 h-5 text-[#B8382E]" aria-hidden="true" />
              <span>Inside This Guide</span>
            </div>
            <ol className="space-y-2 text-sm">
              {article.sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="font-semibold text-[#12263F] hover:text-[#B8382E]">
                    {sec.heading}
                  </a>
                </li>
              ))}
              {article.comparisonTable && (
                <li>
                  <a href="#comparison" className="font-semibold text-[#12263F] hover:text-[#B8382E]">
                    Side-by-Side Comparison
                  </a>
                </li>
              )}
            </ol>
          </aside>

          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white p-2 rounded-sm border border-[#12263F]/20 shadow-sm">
              <img
                src={article.image}
                alt={article.imageAlt}
                className="w-full aspect-[16/9] object-cover rounded-sm"
              />
            </div>

            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="bg-white border border-[#12263F]/15 rounded-sm p-6 sm:p-8 shadow-sm">
                <h2 className="font-serif text-2xl font-bold text-[#12263F]">{sec.heading}</h2>
                <div className="mt-3 space-y-3 text-base text-[#1F2937] leading-relaxed">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}

            {article.comparisonTable && (
              <section id="comparison" className="bg-white border border-[#12263F]/20 rounded-sm overflow-hidden shadow-sm">
                <div className="bg-[#12263F] text-[#F7F3EA] px-6 py-4">
                  <h2 className="font-serif text-xl font-bold text-[#F7F3EA]">
                    Side-by-Side Comparison
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-[#E6ECF2] text-[#12263F]">
                      <tr>
                        {article.comparisonTable.headers.map((h) => (
                          <th key={h} className="px-5 py-3 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#12263F]/10">
                      {article.comparisonTable.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, i) => (
                            <td
                              key={`${row[0]}-${i}`}
                              className={`px-5 py-3 ${i === 0 ? 'font-bold text-[#12263F]' : 'text-[#1F2937]'}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </div>
        </div>
      </article>

      <section className="bg-[#E6ECF2] border-t border-[#12263F]/15 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#12263F] mb-6">
            Explore Related Services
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
