"use client";

import { Loader2, Trash2 } from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createResume, updateResume } from "@/lib/services/resume-service";
import type { ResumeContent, ResumeFormData } from "@/lib/types/resume";
import { ResumePreview } from "./resume-preview";
import { CollapsibleSection } from "@/components/resume/collapsible-section";


const emptyResumeContent: ResumeContent = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
  },
  education: [],
  skills: [],
  projects: [],
  experience: [],
  certifications: [],
  achievements: [],
};

type FormData = ResumeFormData;

export function ResumeBuilderForm() {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isPdfGenerating, setIsPdfGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [existingResumeId, setExistingResumeId] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const pdfPreviewRef = useRef<HTMLDivElement | null>(null);

  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
    reset,
    watch,
  } = useForm<FormData>({
    defaultValues: {
      title: "My Resume",
      ...emptyResumeContent,
    },
  });

  const formValues = watch();

  // Field arrays for dynamic sections
  const educationFields = useFieldArray({
    control,
    name: "education",
  });

  const skillsFields = useFieldArray({
    control,
    name: "skills",
  });

  const projectsFields = useFieldArray({
    control,
    name: "projects",
  });

  const experienceFields = useFieldArray({
    control,
    name: "experience",
  });

  const certificationsFields = useFieldArray({
    control,
    name: "certifications",
  });

  const achievementsFields = useFieldArray({
    control,
    name: "achievements",
  });

  // Load existing resume if it exists
  useEffect(() => {
    let isMounted = true;

    async function loadResume() {
      if (!user) {
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setErrorMessage("");

      try {
        // For now, we'll just set empty form. In a real app, you might fetch the first resume
        // or pass a resume ID via URL params
        setIsLoading(false);
      } catch (error) {
        if (!isMounted) return;
        const message = error instanceof Error ? error.message : "Failed to load resume";
        setErrorMessage(message);
        setIsLoading(false);
      }
    }

    loadResume();

    return () => {
      isMounted = false;
    };
  }, [user]);

  // Clear messages after 5 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  useEffect(() => {
    if (errorMessage) {
      const timer = setTimeout(() => setErrorMessage(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [errorMessage]);

  const onSaveDraft = useCallback(
    async (data: FormData) => {
      if (!user) {
        setErrorMessage("You must be logged in to save a resume");
        return;
      }

      setIsSaving(true);
      setErrorMessage("");
      setSuccessMessage("");

      try {
        const content: ResumeContent = {
          personalInfo: data.personalInfo,
          education: data.education || [],
          skills: data.skills || [],
          projects: data.projects || [],
          experience: data.experience || [],
          certifications: data.certifications || [],
          achievements: data.achievements || [],
        };

        if (existingResumeId) {
          await updateResume(existingResumeId, user.id, data.title, content);
          setSuccessMessage("Resume draft updated successfully!");
        } else {
          const result = await createResume(user.id, data.title, content);
          setExistingResumeId(result.id);
          setSuccessMessage("Resume draft saved successfully!");
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : "Failed to save resume";
        setErrorMessage(message);
      } finally {
        setIsSaving(false);
      }
    },
    [user, existingResumeId],
  );

  const handleDownloadPdf = useCallback(async () => {
    setErrorMessage("");
    setIsPdfGenerating(true);

    try {
      const element = pdfPreviewRef.current;
      if (!element) {
        throw new Error("Resume preview is not available for PDF export.");
      }

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ unit: "pt", format: "a4" });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

      let remainingHeight = imgHeight - pdfHeight;
      while (remainingHeight > 0) {
        position -= pdfHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        remainingHeight -= pdfHeight;
      }

      const filename = `${formValues.title?.trim().replace(/[^a-zA-Z0-9-_ ]/g, "") || "resume"}.pdf`;
      pdf.save(filename);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to generate PDF. Please try again."
      );
    } finally {
      setIsPdfGenerating(false);
    }
  }, [formValues.title]);

  const onUpdate = useCallback(
    async (data: FormData) => {
      if (!user) {
        setErrorMessage("You must be logged in to update a resume");
        return;
      }

      if (!existingResumeId) {
        setErrorMessage("No resume to update. Save as draft first.");
        return;
      }

      setIsUpdating(true);
      setErrorMessage("");
      setSuccessMessage("");

      try {
        const content: ResumeContent = {
          personalInfo: data.personalInfo,
          education: data.education || [],
          skills: data.skills || [],
          projects: data.projects || [],
          experience: data.experience || [],
          certifications: data.certifications || [],
          achievements: data.achievements || [],
        };

        await updateResume(existingResumeId, user.id, data.title, content);
        setSuccessMessage("Resume updated successfully!");
      } catch (error) {
        const message = error instanceof Error ? error.message : "Failed to update resume";
        setErrorMessage(message);
      } finally {
        setIsUpdating(false);
      }
    },
    [user, existingResumeId],
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-3 py-12 text-sm font-medium text-slate-600">
        <Loader2 aria-hidden="true" className="animate-spin text-blue-600" size={20} />
        Loading resume...
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Main Form */}
      <div className="lg:col-span-2">
        <form onSubmit={handleSubmit(onSaveDraft)} className="space-y-8">
          {/* Success Message */}
          {successMessage && (
            <div className="rounded-md border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {successMessage}
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </div>
          )}

          {/* Resume Title */}
          <div>
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Resume Title</h2>
            <Input
              label="Resume Title"
              placeholder="e.g., Software Engineer Resume"
              {...register("title", {
                required: "Resume title is required",
              })}
            />
            {errors.title && (
              <span className="mt-1 text-xs text-red-600">{errors.title.message}</span>
            )}
          </div>

          <CollapsibleSection title="Personal Information" number={1}>
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                label="Full Name"
                placeholder="John Doe"
                {...register("personalInfo.fullName", {
                  required: "Full name is required",
                })}
              />
              <Input
                label="Email"
                placeholder="john@example.com"
                type="email"
                {...register("personalInfo.email", {
                  required: "Email is required",
                })}
              />
              <Input
                label="Phone"
                placeholder="+1 (555) 123-4567"
                {...register("personalInfo.phone")}
              />
              <Input
                label="Location"
                placeholder="City, Country"
                {...register("personalInfo.location")}
              />
              <Input
                label="Website"
                placeholder="https://yourwebsite.com"
                {...register("personalInfo.website")}
              />
              <Input
                label="LinkedIn"
                placeholder="https://linkedin.com/in/yourprofile"
                {...register("personalInfo.linkedin")}
              />
              <Input
                label="GitHub"
                placeholder="https://github.com/yourprofile"
                {...register("personalInfo.github")}
              />
            </div>
          </CollapsibleSection>
          {/* Section 2: Education */}
          <div className="space-y-4 rounded-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">2. Education</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  educationFields.append({
                    id: Math.random().toString(36).substr(2, 9),
                    school: "",
                    degree: "",
                    field: "",
                    startDate: "",
                    endDate: "",
                    currentlyStudying: false,
                    description: "",
                  })
                }
              >
                + Add Education
              </Button>
            </div>
            {educationFields.fields.map((field, index) => (
              <div key={field.id} className="space-y-3 rounded-lg border border-slate-100 p-4">
                <div className="grid gap-3 md:grid-cols-2">
                  <Input
                    label="School/University"
                    placeholder="Harvard University"
                    {...register(`education.${index}.school`)}
                  />
                  <Input
                    label="Degree"
                    placeholder="Bachelor of Science"
                    {...register(`education.${index}.degree`)}
                  />
                  <Input
                    label="Field of Study"
                    placeholder="Computer Science"
                    {...register(`education.${index}.field`)}
                  />
                  <Input
                    label="Start Date"
                    placeholder="2020-01"
                    type="month"
                    {...register(`education.${index}.startDate`)}
                  />
                  <Input
                    label="End Date"
                    placeholder="2024-05"
                    type="month"
                    {...register(`education.${index}.endDate`)}
                  />
                </div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    {...register(`education.${index}.currentlyStudying`)}
                  />
                  <span className="text-sm text-slate-600">Currently Studying</span>
                </label>
                <Textarea
                  label="Description"
                  placeholder="Relevant coursework, achievements, etc."
                  {...register(`education.${index}.description`)}
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => educationFields.remove(index)}
                >
                  <Trash2 size={16} />
                  Remove
                </Button>
              </div>
            ))}
          </div>

          {/* Section 3: Skills */}
          <div className="space-y-4 rounded-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">3. Skills</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  skillsFields.append({
                    id: Math.random().toString(36).substr(2, 9),
                    category: "",
                    skills: "",
                  })
                }
              >
                + Add Skill Category
              </Button>
            </div>
            {skillsFields.fields.map((field, index) => (
              <div key={field.id} className="space-y-3 rounded-lg border border-slate-100 p-4">
                <Input
                  label="Category"
                  placeholder="e.g., Languages, Frameworks, Tools"
                  {...register(`skills.${index}.category`)}
                />
                <Textarea
                  label="Skills (comma-separated)"
                  placeholder="JavaScript, TypeScript, React, Node.js"
                  {...register(`skills.${index}.skills`)}
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => skillsFields.remove(index)}
                >
                  <Trash2 size={16} />
                  Remove
                </Button>
              </div>
            ))}
          </div>

          {/* Section 4: Experience */}
          <div className="space-y-4 rounded-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">4. Experience</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  experienceFields.append({
                    id: Math.random().toString(36).substr(2, 9),
                    jobTitle: "",
                    company: "",
                    location: "",
                    startDate: "",
                    endDate: "",
                    currentlyWorking: false,
                    description: "",
                  })
                }
              >
                + Add Experience
              </Button>
            </div>
            {experienceFields.fields.map((field, index) => (
              <div key={field.id} className="space-y-3 rounded-lg border border-slate-100 p-4">
                <div className="grid gap-3 md:grid-cols-2">
                  <Input
                    label="Job Title"
                    placeholder="Senior Software Engineer"
                    {...register(`experience.${index}.jobTitle`)}
                  />
                  <Input
                    label="Company"
                    placeholder="Tech Company Inc."
                    {...register(`experience.${index}.company`)}
                  />
                  <Input
                    label="Location"
                    placeholder="San Francisco, CA"
                    {...register(`experience.${index}.location`)}
                  />
                  <Input
                    label="Start Date"
                    placeholder="2020-01"
                    type="month"
                    {...register(`experience.${index}.startDate`)}
                  />
                  <Input
                    label="End Date"
                    placeholder="2023-12"
                    type="month"
                    {...register(`experience.${index}.endDate`)}
                  />
                </div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    {...register(`experience.${index}.currentlyWorking`)}
                  />
                  <span className="text-sm text-slate-600">Currently Working Here</span>
                </label>
                <Textarea
                  label="Job Description"
                  placeholder="Describe your responsibilities and achievements"
                  {...register(`experience.${index}.description`)}
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => experienceFields.remove(index)}
                >
                  <Trash2 size={16} />
                  Remove
                </Button>
              </div>
            ))}
          </div>

          {/* Section 5: Projects */}
          <div className="space-y-4 rounded-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">5. Projects</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  projectsFields.append({
                    id: Math.random().toString(36).substr(2, 9),
                    title: "",
                    description: "",
                    technologies: "",
                    link: "",
                    startDate: "",
                    endDate: "",
                  })
                }
              >
                + Add Project
              </Button>
            </div>
            {projectsFields.fields.map((field, index) => (
              <div key={field.id} className="space-y-3 rounded-lg border border-slate-100 p-4">
                <div className="grid gap-3 md:grid-cols-2">
                  <Input
                    label="Project Title"
                    placeholder="E-Commerce Platform"
                    {...register(`projects.${index}.title`)}
                  />
                  <Input
                    label="Project Link"
                    placeholder="https://github.com/..."
                    type="url"
                    {...register(`projects.${index}.link`)}
                  />
                  <Input
                    label="Start Date"
                    placeholder="2023-01"
                    type="month"
                    {...register(`projects.${index}.startDate`)}
                  />
                  <Input
                    label="End Date"
                    placeholder="2023-06"
                    type="month"
                    {...register(`projects.${index}.endDate`)}
                  />
                </div>
                <Textarea
                  label="Project Description"
                  placeholder="Brief description of the project and your role"
                  {...register(`projects.${index}.description`)}
                />
                <Textarea
                  label="Technologies Used (comma-separated)"
                  placeholder="React, Node.js, PostgreSQL, AWS"
                  {...register(`projects.${index}.technologies`)}
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => projectsFields.remove(index)}
                >
                  <Trash2 size={16} />
                  Remove
                </Button>
              </div>
            ))}
          </div>

          {/* Section 6: Certifications */}
          <div className="space-y-4 rounded-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">6. Certifications</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  certificationsFields.append({
                    id: Math.random().toString(36).substr(2, 9),
                    name: "",
                    issuer: "",
                    issueDate: "",
                    expiryDate: "",
                    credentialId: "",
                    credentialUrl: "",
                  })
                }
              >
                + Add Certification
              </Button>
            </div>
            {certificationsFields.fields.map((field, index) => (
              <div key={field.id} className="space-y-3 rounded-lg border border-slate-100 p-4">
                <div className="grid gap-3 md:grid-cols-2">
                  <Input
                    label="Certification Name"
                    placeholder="AWS Solutions Architect"
                    {...register(`certifications.${index}.name`)}
                  />
                  <Input
                    label="Issuer"
                    placeholder="Amazon Web Services"
                    {...register(`certifications.${index}.issuer`)}
                  />
                  <Input
                    label="Issue Date"
                    placeholder="2023-01"
                    type="month"
                    {...register(`certifications.${index}.issueDate`)}
                  />
                  <Input
                    label="Expiry Date"
                    placeholder="2025-01"
                    type="month"
                    {...register(`certifications.${index}.expiryDate`)}
                  />
                  <Input
                    label="Credential ID"
                    placeholder="ABC123456"
                    {...register(`certifications.${index}.credentialId`)}
                  />
                  <Input
                    label="Credential URL"
                    placeholder="https://credentials.aws.com/..."
                    type="url"
                    {...register(`certifications.${index}.credentialUrl`)}
                  />
                </div>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => certificationsFields.remove(index)}
                >
                  <Trash2 size={16} />
                  Remove
                </Button>
              </div>
            ))}
          </div>

          {/* Section 7: Achievements */}
          <div className="space-y-4 rounded-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">7. Achievements</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  achievementsFields.append({
                    id: Math.random().toString(36).substr(2, 9),
                    title: "",
                    description: "",
                    date: "",
                  })
                }
              >
                + Add Achievement
              </Button>
            </div>
            {achievementsFields.fields.map((field, index) => (
              <div key={field.id} className="space-y-3 rounded-lg border border-slate-100 p-4">
                <div className="grid gap-3 md:grid-cols-2">
                  <Input
                    label="Achievement Title"
                    placeholder="Employee of the Month"
                    {...register(`achievements.${index}.title`)}
                  />
                  <Input
                    label="Date"
                    placeholder="2023-06"
                    type="month"
                    {...register(`achievements.${index}.date`)}
                  />
                </div>
                <Textarea
                  label="Achievement Description"
                  placeholder="Describe the achievement and why it's relevant"
                  {...register(`achievements.${index}.description`)}
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => achievementsFields.remove(index)}
                >
                  <Trash2 size={16} />
                  Remove
                </Button>
              </div>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 pt-6">
            <Button
              type="submit"
              disabled={isSaving || isUpdating || isPdfGenerating}
              className="flex-1 min-w-[200px]"
            >
              {isSaving ? (
                <>
                  <Loader2 aria-hidden="true" className="animate-spin" size={18} />
                  Saving Draft...
                </>
              ) : (
                "Save Draft"
              )}
            </Button>

            <Button
              type="button"
              variant="secondary"
              disabled={isSaving || isUpdating || isPdfGenerating || !existingResumeId}
              onClick={handleSubmit(onUpdate)}
              className="flex-1 min-w-[200px]"
            >
              {isUpdating ? (
                <>
                  <Loader2 aria-hidden="true" className="animate-spin" size={18} />
                  Updating...
                </>
              ) : (
                "Update Resume"
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleDownloadPdf}
              disabled={isSaving || isUpdating || isPdfGenerating}
              className="flex-1 min-w-[200px]"
            >
              {isPdfGenerating ? (
                <>
                  <Loader2 aria-hidden="true" className="animate-spin" size={18} />
                  Generating PDF...
                </>
              ) : (
                "Download PDF"
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => setShowPreview(!showPreview)}
              className="flex-1 min-w-[200px]"
            >
              {showPreview ? "Hide Preview" : "Show Preview"}
            </Button>
          </div>
        </form>
      </div>

      {/* Preview Panel */}
      {showPreview && (
        <div className="lg:col-span-1">
          <div className="sticky top-6 max-h-[90vh] overflow-y-auto rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="mb-4 font-semibold text-slate-900">Live Preview</h3>
            <ResumePreview data={formValues} />
          </div>
        </div>
      )}

      <div
        ref={pdfPreviewRef}
        className="pointer-events-none absolute left-[-9999px] top-0 w-[595px] opacity-0"
        aria-hidden="true"
      >
        <ResumePreview data={formValues} />
      </div>
    </div>
  );
}
