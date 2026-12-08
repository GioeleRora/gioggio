import Image from "next/image";
import { ArrowUpRight, Check, Download, ShieldCheck, ShoppingBag, X } from "lucide-react";
import { ProjectOfficialSite as OfficialSiteData } from "@/types/project";
import { Button } from "@/components/ui/Button";

interface ProjectOfficialSiteProps {
  data: OfficialSiteData;
}

export function ProjectOfficialSite({ data }: ProjectOfficialSiteProps) {
  return (
    <section className="mb-14" aria-labelledby="official-site-heading">
      {/* Main banner */}
      <div className="bento-card rounded-2xl p-6 sm:p-8 mb-6">
        <h2
          id="official-site-heading"
          className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2.5"
        >
          {data.tagline}
        </h2>
        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl mb-5">
          {data.intro}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {data.statusBadges.map((badge) => (
            <span
              key={badge}
              className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono text-emerald-300"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button href={data.url} external variant="primary" size="md">
            <span>Official Website</span>
            <ArrowUpRight className="w-4 h-4" />
          </Button>
          {data.download && (
            <Button href={data.download.url} external variant="outline" size="md">
              <Download className="w-4 h-4 text-emerald-400" />
              <span>{data.download.label}</span>
            </Button>
          )}
        </div>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        {data.pillars.map((pillar, idx) => (
          <div key={pillar.title} className="bento-card rounded-2xl p-5 flex flex-col overflow-hidden">
            {pillar.imageUrl && (
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-zinc-950 border border-white/[0.07] mb-4">
                <Image
                  src={pillar.imageUrl}
                  alt={pillar.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 320px"
                  className={idx === 0 ? "object-cover object-top" : "object-cover"}
                />
              </div>
            )}
            <h3 className="text-base font-bold text-white mb-1">{pillar.title}</h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-3">{pillar.description}</p>
            <ul className="mt-auto space-y-1.5 text-xs text-zinc-300">
              {pillar.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Comparison */}
      {data.comparison && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          <div className="bento-card rounded-2xl p-5 sm:p-6">
            <h3 className="text-sm font-semibold text-rose-400 mb-3">Regular alarm</h3>
            <ul className="space-y-2 text-sm text-zinc-300">
              {data.comparison.without.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <X className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bento-card rounded-2xl p-5 sm:p-6">
            <h3 className="text-sm font-semibold text-emerald-400 mb-3">With TapOut</h3>
            <ul className="space-y-2 text-sm text-zinc-300">
              {data.comparison.withApp.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Privacy / Shop */}
      {(data.privacy || data.shop) && (
        <div className={`grid grid-cols-1 ${data.privacy && data.shop ? "md:grid-cols-2" : ""} gap-5`}>
          {data.privacy && (
            <div className="bento-card rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 text-emerald-400 mb-3">
                <ShieldCheck className="w-4 h-4" />
                <h3 className="text-sm font-semibold text-white">{data.privacy.headline}</h3>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {data.privacy.points.map((point) => (
                  <li key={point.title}>
                    <span className="text-zinc-200 font-medium">{point.title}. </span>
                    <span className="text-zinc-400">{point.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {data.shop && (
            <div className="bento-card rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 text-cyan-400 mb-3">
                <ShoppingBag className="w-4 h-4" />
                <h3 className="text-sm font-semibold text-white">{data.shop.title}</h3>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">{data.shop.description}</p>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
