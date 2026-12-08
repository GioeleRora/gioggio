import { Metadata } from "next";
import Link from "next/link";
import { Download, Globe, Mail, MapPin, ArrowLeft, Phone, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cvData } from "@/data/cv";
import { profileData } from "@/data/profile";
import { CvPrintButton } from "@/components/cv/CvPrintButton";
import { LinkedinIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "CV | Gioele Rora",
  description:
    "Curriculum Vitae of Gioele Rora — B.Sc. Computer Engineering @ Politecnico di Torino.",
};

export default function CvPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Home</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/[0.07]">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            {profileData.name} {profileData.surname}
          </h1>
          <p className="text-zinc-400 text-sm mt-1">{profileData.role}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button href={cvData.pdfDownloadUrl} external size="md" variant="outline">
            <ExternalLink className="w-4 h-4 text-cyan-400" />
            <span>Open PDF</span>
          </Button>

          <Button href={cvData.pdfDownloadUrl} external download size="md" variant="primary">
            <Download className="w-4 h-4" />
            <span>Download</span>
          </Button>

          <CvPrintButton />
        </div>
      </div>

      {/* PDF Viewer */}
      <section className="mb-12">
        <div className="bento-card rounded-2xl overflow-hidden bg-zinc-950/90">
          <iframe
            src={`${cvData.pdfDownloadUrl}#view=FitH`}
            title="Gioele Rora CV PDF"
            className="w-full h-[640px] sm:h-[820px] border-0"
          />
        </div>
      </section>

      {/* Contact strip */}
      <div className="bento-card rounded-2xl p-5 mb-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-zinc-300">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
          <span>{profileData.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
          <a href={`mailto:${profileData.email}`} className="hover:underline truncate">
            {profileData.email}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <LinkedinIcon className="w-4 h-4 text-cyan-400 shrink-0" />
          <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline truncate">
            linkedin.com/in/gioelerora
          </a>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-purple-400 shrink-0" />
          <a href={profileData.github} target="_blank" rel="noopener noreferrer" className="hover:underline truncate">
            github.com/GioeleRora
          </a>
        </div>
        {profileData.phone && (
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-amber-400 shrink-0" />
            <a href={`tel:${profileData.phone}`} className="hover:underline">
              {profileData.phone}
            </a>
          </div>
        )}
      </div>

      {/* Summary */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-white mb-4">Summary</h2>
        <div className="bento-card rounded-2xl p-5 sm:p-6 text-sm text-zinc-300 leading-relaxed">
          {cvData.summary}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-white mb-5">Experience</h2>

        <div className="space-y-4">
          {cvData.workExperiences.map((exp, index) => (
            <div key={index} className="bento-card rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h3 className="text-base font-bold text-white">{exp.role}</h3>
                  <span className="text-sm text-cyan-400 font-medium">{exp.company}</span>
                </div>
                <span className="text-xs font-mono text-zinc-500">{exp.period}</span>
              </div>

              <p className="text-sm text-zinc-400 mb-3 leading-relaxed">{exp.description}</p>

              <ul className="space-y-1 text-xs text-zinc-300 mb-3">
                {exp.achievements.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-mono">›</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                {exp.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.06] text-[11px] font-mono text-zinc-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-white mb-5">Education</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cvData.education.map((edu, index) => (
            <div key={index} className="bento-card rounded-2xl p-5">
              <span className="text-xs font-mono text-zinc-500 block mb-1">{edu.period}</span>
              <h3 className="text-sm font-bold text-white mb-1">{edu.degree}</h3>
              <span className="text-xs text-cyan-400 block mb-2">{edu.institution}</span>
              {edu.description && <p className="text-xs text-zinc-400 leading-relaxed">{edu.description}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Honors & Languages */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section>
          <h2 className="text-lg font-bold text-white mb-4">Honors</h2>
          <div className="bento-card rounded-2xl p-5 space-y-3.5">
            {cvData.certifications.map((cert, index) => (
              <div key={index} className="border-b border-white/[0.06] last:border-0 pb-3 last:pb-0">
                <h3 className="text-sm font-semibold text-white">{cert.name}</h3>
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500 mt-0.5">
                  <span>{cert.issuer}</span>
                  <span>{cert.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-white mb-4">Languages</h2>
          <div className="bento-card rounded-2xl p-5 space-y-3">
            {cvData.languages.map((lang, index) => (
              <div key={index} className="flex items-center justify-between text-sm py-1 border-b border-white/[0.06] last:border-0">
                <span className="font-medium text-white">{lang.language}</span>
                <span className="text-xs font-mono text-zinc-400">{lang.level}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
