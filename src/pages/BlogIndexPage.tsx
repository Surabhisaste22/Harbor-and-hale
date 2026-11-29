import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { Breadcrumb } from '../components/Breadcrumb';
import { CTABand } from '../components/CTABand';
import { BLOG_POSTS } from '../data/content';

export function BlogIndexPage() {
  const [category, setCategory] = useState<'All' | 'Heating' | 'Cooling' | 'Plumbing' | 'Home Tips'>('All');

  const categories = ['All', 'Heating', 'Cooling', 'Plumbing', 'Home Tips'] as const;
  const filtered =
    category === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category);

  return (
    <>
      <PageHead
        title="Homeowner Blog & Seasonal Care Guides"
        description="Practical HVAC and plumbing advice for Springfield and Ozarks homeowners: preparing for winter, water heater warning signs, SEER vs. SEER2, filter tips, frozen pipes, and heat pumps."
      />

      <Breadcrumb items={[{ label: 'Blog' }]} />

      <section className="bg-[#F7F3EA] border-b border-[#12263F]/15 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="ribbon-badge mb-3">Springfield Homeowner Library</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-black text-[#12263F]">
            Ozarks Home Comfort &amp; Plumbing Blog
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#1F2937] max-w-2xl">
            Written by our licensed technicians to help you spot problems early, compare equipment fairly, and avoid unnecessary repair bills.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-sm text-sm font-bold transition-colors ${
                  category === cat
                    ? 'bg-[#B8382E] text-[#F7F3EA]'
                    : 'bg-white border border-[#12263F]/20 text-[#12263F] hover:bg-[#12263F] hover:text-[#F7F3EA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-[#12263F]/15 rounded-sm overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <Link to={`/blog/${post.slug}`} className="block aspect-[16/10] bg-[#E6ECF2] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#1F2937]/80 mb-2">
                    <span className="bg-[#E6ECF2] text-[#12263F] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
                      {post.date}
                    </span>
                  </div>
                  <h2 className="font-serif text-xl font-bold text-[#12263F] leading-snug">
                    <Link to={`/blog/${post.slug}`} className="hover:text-[#B8382E]">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm text-[#1F2937] leading-relaxed">{post.excerpt}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#12263F]/10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#12263F]">
                  <User className="w-3.5 h-3.5 text-[#B8382E]" aria-hidden="true" />
                  {post.author}
                </span>
                <Link
                  to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#B8382E] hover:text-[#12263F]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABand />
    </>
  );
}
