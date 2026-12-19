import Image from "next/image";
import { profilePhoto } from "@/content/photo";
import AnalyticsLink from "@/components/analytics/AnalyticsLink";
import Section from "@/components/Section";
import type { LocalizedProfileContent } from "@/content/profile";

type ResumeSectionProps = {
  content: LocalizedProfileContent;
  id?: string;
};

export default function ResumeSection({ content, id = "resume" }: ResumeSectionProps) {
  return (
    <Section
      id={id}
      title={content.resumePage.title}
      description={content.resumePage.description}
    >
      <article className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 sm:p-6">
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-slate-700/60">
            <Image
              src={profilePhoto}
              alt={content.profile.name}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-base font-semibold text-slate-100">{content.profile.name}</p>
            <h3 className="text-sm font-medium text-slate-400">{content.resumePage.downloadTitle}</h3>
          </div>
        </div>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
          {content.resumePage.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2">
              <span className="pt-1 text-sky-400" aria-hidden="true">
                •
              </span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-3">
          <AnalyticsLink
            href="/resume-pt.pdf"
            download
            eventName="resume_download_clicked"
            eventProperties={{ file: "resume-pt.pdf", locale: "pt", location: id }}
            className="rounded-md bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-all duration-200 hover:opacity-90 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            {content.actions.downloadPt}
          </AnalyticsLink>
          <AnalyticsLink
            href={content.profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            eventName="social_link_clicked"
            eventProperties={{ location: id, platform: "linkedin" }}
            className="rounded-md border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-100 transition-all duration-200 hover:border-slate-600 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
          >
            {content.actions.linkedinProfile}
          </AnalyticsLink>
        </div>

        <p className="mt-4 text-xs text-slate-400">
          {content.resumePage.lastUpdateLabel}: {content.resumePage.lastUpdateValue}
        </p>
      </article>
    </Section>
  );
}
