"use client";

import type { ResumeFormData } from "@/lib/types/resume";

type ResumePreviewProps = {
  data: ResumeFormData;
};

/**
 * Professional A4-style resume preview with modern typography
 * Updates in real-time as user types
 */
export function ResumePreview({ data }: ResumePreviewProps) {
  if (!data.personalInfo) {
    return null;
  }

  const hasContent =
    data.personalInfo.fullName ||
    (data.education && data.education.length > 0) ||
    (data.experience && data.experience.length > 0) ||
    (data.skills && data.skills.length > 0) ||
    (data.projects && data.projects.length > 0);

  if (!hasContent) {
    return (
      <div className="rounded-lg border border-slate-300 bg-slate-50 p-8 text-center">
        <p className="text-sm text-slate-600">
          Start filling in your resume details to see the preview
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* A4 Preview Container */}
      <div
        id="resume-preview-container"
        className="rounded-lg border border-slate-300 bg-white shadow-lg"
      >
        {/* A4 Page - 8.5" x 11" = 595px x 842px at 72dpi */}
        <div
          className="resume-page mx-auto bg-white text-slate-900"
          style={{ maxWidth: "595px" }}
        >
          {/* Header with Contact Info */}
          <div className="border-b-2 border-slate-800 px-12 py-8">
            {/* Name */}
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              {data.personalInfo.fullName || "Your Name"}
            </h1>

            {/* Contact Information */}
            <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-700">
              {data.personalInfo.email && (
                <span>{data.personalInfo.email}</span>
              )}
              {data.personalInfo.phone && (
                <span>•</span>
              )}
              {data.personalInfo.phone && (
                <span>{data.personalInfo.phone}</span>
              )}
              {data.personalInfo.location && (
                <span>•</span>
              )}
              {data.personalInfo.location && (
                <span>{data.personalInfo.location}</span>
              )}
            </div>

            {/* Social Links */}
            {(data.personalInfo.linkedin ||
              data.personalInfo.github ||
              data.personalInfo.website) && (
              <div className="mt-2 flex flex-wrap gap-4 text-xs text-blue-600">
                {data.personalInfo.website && (
                  <span>{data.personalInfo.website}</span>
                )}
                {data.personalInfo.linkedin && (
                  <span>
                    {data.personalInfo.linkedin.replace("https://", "")}
                  </span>
                )}
                {data.personalInfo.github && (
                  <span>{data.personalInfo.github.replace("https://", "")}</span>
                )}
              </div>
            )}
          </div>

          {/* Resume Content */}
          <div className="space-y-3 px-12 py-8">
            {/* Experience Section */}
            {data.experience && data.experience.length > 0 && (
              <section>
                <h2 className="border-b border-slate-400 pb-1 text-sm font-bold uppercase tracking-widest text-slate-800">
                  Experience
                </h2>
                <div className="mt-2 space-y-3">
                  {data.experience.map((exp, index) => (
                    <div key={index}>
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-900">
                          {exp.jobTitle}
                        </span>
                        {exp.startDate && (
                          <span className="text-xs text-slate-600">
                            {exp.startDate}
                            {exp.endDate ? ` – ${exp.endDate}` : ""}
                            {exp.currentlyWorking ? " (Current)" : ""}
                          </span>
                        )}
                      </div>
                      {(exp.company || exp.location) && (
                        <div className="text-xs text-slate-600">
                          {exp.company}
                          {exp.location && ` • ${exp.location}`}
                        </div>
                      )}
                      {exp.description && (
                        <p className="mt-1 text-xs text-slate-700 leading-snug">
                          {exp.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education Section */}
            {data.education && data.education.length > 0 && (
              <section>
                <h2 className="border-b border-slate-400 pb-1 text-sm font-bold uppercase tracking-widest text-slate-800">
                  Education
                </h2>
                <div className="mt-2 space-y-3">
                  {data.education.map((edu, index) => (
                    <div key={index}>
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-900">
                          {edu.degree}
                          {edu.field && ` in ${edu.field}`}
                        </span>
                        {edu.startDate && (
                          <span className="text-xs text-slate-600">
                            {edu.startDate}
                            {edu.endDate ? ` – ${edu.endDate}` : ""}
                            {edu.currentlyStudying ? " (Current)" : ""}
                          </span>
                        )}
                      </div>
                      {edu.school && (
                        <div className="text-xs text-slate-600">{edu.school}</div>
                      )}
                      {edu.description && (
                        <p className="mt-1 text-xs text-slate-700 leading-snug">
                          {edu.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Skills Section */}
            {data.skills && data.skills.length > 0 && (
              <section>
                <h2 className="border-b border-slate-400 pb-1 text-sm font-bold uppercase tracking-widest text-slate-800">
                  Skills
                </h2>
                <div className="mt-2 space-y-2">
                  {data.skills.map((skillGroup, index) => (
                    <div key={index}>
                      {skillGroup.category && (
                        <span className="font-semibold text-slate-900">
                          {skillGroup.category}:{" "}
                        </span>
                      )}
                      {skillGroup.skills && (
                        <span className="text-xs text-slate-700">
                          {skillGroup.skills}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects Section */}
            {data.projects && data.projects.length > 0 && (
              <section>
                <h2 className="border-b border-slate-400 pb-1 text-sm font-bold uppercase tracking-widest text-slate-800">
                  Projects
                </h2>
                <div className="mt-2 space-y-3">
                  {data.projects.map((project, index) => (
                    <div key={index}>
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-900">
                          {project.title}
                        </span>
                        {project.startDate && (
                          <span className="text-xs text-slate-600">
                            {project.startDate}
                            {project.endDate ? ` – ${project.endDate}` : ""}
                          </span>
                        )}
                      </div>
                      {project.technologies && (
                        <div className="text-xs text-slate-600">
                          {project.technologies}
                        </div>
                      )}
                      {project.description && (
                        <p className="mt-1 text-xs text-slate-700 leading-snug">
                          {project.description}
                        </p>
                      )}
                      {project.link && (
                        <div className="mt-1 text-xs text-blue-600">
                          {project.link}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications Section */}
            {data.certifications && data.certifications.length > 0 && (
              <section>
                <h2 className="border-b border-slate-400 pb-1 text-sm font-bold uppercase tracking-widest text-slate-800">
                  Certifications
                </h2>
                <div className="mt-2 space-y-2">
                  {data.certifications.map((cert, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="font-semibold text-slate-900">
                        {cert.name}
                      </span>
                      {cert.issueDate && (
                        <span className="text-xs text-slate-600">
                          {cert.issueDate}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Achievements Section */}
            {data.achievements && data.achievements.length > 0 && (
              <section>
                <h2 className="border-b border-slate-400 pb-1 text-sm font-bold uppercase tracking-widest text-slate-800">
                  Achievements
                </h2>
                <div className="mt-2 space-y-2">
                  {data.achievements.map((achievement, index) => (
                    <div key={index}>
                      <div className="font-semibold text-slate-900">
                        {achievement.title}
                      </div>
                      {achievement.description && (
                        <p className="text-xs text-slate-700 leading-snug">
                          {achievement.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      {/* Print Hint */}
      <p className="text-center text-xs text-slate-500">
        💡 Use Ctrl+P (or Cmd+P) to print as PDF for ATS compatibility
      </p>
    </div>
  );
}
