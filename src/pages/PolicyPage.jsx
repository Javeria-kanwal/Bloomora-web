import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, Info } from 'lucide-react';
import { getPolicyBySlug, STORE_POLICIES } from '../config/policies';

export default function PolicyPage() {
  const { policySlug } = useParams();
  const activePolicy = getPolicyBySlug(policySlug || 'delivery');

  return (
    <div className="bg-[#FFFDF8] min-h-screen py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Back Link */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5C5855] hover:text-[#292929] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Bloomora Home
          </Link>
        </div>

        {/* Policy Navigation Pills */}
        <nav
          aria-label="Store Policies"
          className="flex flex-wrap items-center gap-2 mb-8 pb-6 border-b border-[#292929]/10"
        >
          {STORE_POLICIES.map((policy) => {
            const isActive = policy.slug === activePolicy.slug;
            return (
              <Link
                key={policy.slug}
                to={`/policies/${policy.slug}`}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#292929] text-[#FFFDF8]'
                    : 'bg-[#FAF6F0] text-[#5C5855] border border-[#292929]/10 hover:text-[#292929] hover:border-[#C98795]'
                }`}
              >
                {policy.shortTitle}
              </Link>
            );
          })}
        </nav>

        {/* Policy Document Card */}
        <article className="p-7 sm:p-12 rounded-[2rem] bg-[#FAF6F0] border border-[#292929]/8 space-y-8">
          <header className="space-y-4 border-b border-[#292929]/10 pb-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4DDE2]/75 text-[#B06B7A] text-xs font-medium">
                <FileText className="w-3.5 h-3.5" />
                {activePolicy.badge}
              </span>
              <span className="text-xs text-[#7B8B72] font-medium">
                {activePolicy.lastUpdated}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#292929]">
              {activePolicy.title}
            </h1>
            <p className="text-sm sm:text-base text-[#5C5855] leading-relaxed">
              {activePolicy.summary}
            </p>

            <div className="p-3.5 rounded-2xl bg-[#FFFDF8] border border-[#292929]/8 flex items-start gap-2.5 text-xs text-[#5C5855]">
              <Info className="w-4 h-4 text-[#C98795] shrink-0 mt-0.5" />
              <span>
                This is an editable draft policy stored in{' '}
                <code className="px-1 py-0.5 rounded bg-[#FAF6F0] border border-[#292929]/10">
                  src/config/policies.js
                </code>
                . Review and adapt with your final courier and legal terms before production launch.
              </span>
            </div>
          </header>

          <div className="space-y-6">
            {activePolicy.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="font-serif text-2xl font-semibold text-[#292929]">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base text-[#5C5855] leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <footer className="pt-6 border-t border-[#292929]/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[#5C5855]">
              Questions about this draft policy? Reach out via our Contact page.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="px-5 py-2.5 rounded-full border border-[#292929]/20 text-xs font-medium text-[#292929] hover:bg-[#FFFDF8] transition-colors"
              >
                Contact Support
              </Link>
              <Link
                to="/shop"
                className="px-5 py-2.5 rounded-full bg-[#292929] text-[#FFFDF8] text-xs font-medium hover:bg-[#C98795] transition-colors"
              >
                Explore Blooms
              </Link>
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
}
