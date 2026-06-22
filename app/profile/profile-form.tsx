"use client";

import { Loader2, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";

type ProfileFormValues = {
  fullName: string;
  college: string;
  degree: string;
  skills: string;
  careerGoal: string;
};

type ProfileRow = {
  full_name: string | null;
  college: string | null;
  degree: string | null;
  skills: string[] | null;
  career_goal: string | null;
};

const emptyProfile: ProfileFormValues = {
  careerGoal: "",
  college: "",
  degree: "",
  fullName: "",
  skills: "",
};

function parseSkills(value: string): string[] {
  return value
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);
}

export function ProfileForm() {
  const { user } = useAuth();
  const router = useRouter();
  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
  } = useForm<ProfileFormValues>({
    defaultValues: emptyProfile,
  });

  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      if (!user) {
        return;
      }

      setIsLoadingProfile(true);
      setErrorMessage("");

      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, college, degree, skills, career_goal")
        .eq("user_id", user.id)
        .maybeSingle<ProfileRow>();

      if (!isMounted) {
        return;
      }

      if (error) {
        setErrorMessage(error.message);
        setIsLoadingProfile(false);
        return;
      }

      reset({
        careerGoal: data?.career_goal ?? "",
        college: data?.college ?? "",
        degree: data?.degree ?? "",
        fullName: data?.full_name ?? "",
        skills: data?.skills?.join(", ") ?? "",
      });
      setIsLoadingProfile(false);
    }

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, [reset, user]);

  const onSubmit: SubmitHandler<ProfileFormValues> = async (values) => {
    if (!user) {
      setErrorMessage("You must be logged in to save your profile.");
      return;
    }

    setErrorMessage("");
    setSuccessMessage("");

    const { error } = await supabase.from("profiles").upsert(
      {
        career_goal: values.careerGoal,
        college: values.college,
        degree: values.degree,
        full_name: values.fullName,
        skills: parseSkills(values.skills),
        user_id: user.id,
      },
      {
        onConflict: "user_id",
      },
    );

    if (error) {
      setErrorMessage(error.message);
      return;
    }

    setSuccessMessage("Profile saved successfully. Redirecting to dashboard...");
    window.setTimeout(() => {
      router.replace("/dashboard");
      router.refresh();
    }, 900);
  };

  if (isLoadingProfile) {
    return (
      <div className="flex items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white px-5 py-8 text-sm font-medium text-slate-600">
        <Loader2 aria-hidden="true" className="animate-spin text-blue-600" size={18} />
        Loading your profile...
      </div>
    );
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit(onSubmit)}>
      {errorMessage ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </div>
      ) : null}
      {successMessage ? (
        <div className="rounded-md border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
          {successMessage}
        </div>
      ) : null}

      <Input
        autoComplete="name"
        label="Full Name"
        placeholder="Your full name"
        {...register("fullName", {
          required: "Full name is required.",
        })}
        helperText={errors.fullName?.message}
      />
      <Input
        label="College"
        placeholder="Your college or university"
        {...register("college", {
          required: "College is required.",
        })}
        helperText={errors.college?.message}
      />
      <Input
        label="Degree"
        placeholder="B.Tech Computer Science"
        {...register("degree", {
          required: "Degree is required.",
        })}
        helperText={errors.degree?.message}
      />
      <Input
        helperText={errors.skills?.message ?? "Separate skills with commas."}
        label="Skills"
        placeholder="React, TypeScript, SQL"
        {...register("skills", {
          required: "Add at least one skill.",
          validate: (value) =>
            parseSkills(value).length > 0 || "Add at least one skill.",
        })}
      />
      <Input
        label="Career Goal"
        placeholder="Frontend developer role at a product company"
        {...register("careerGoal", {
          required: "Career goal is required.",
        })}
        helperText={errors.careerGoal?.message}
      />

      <Button className="w-full sm:w-fit" disabled={isSubmitting} type="submit">
        {isSubmitting ? (
          <>
            <Loader2 aria-hidden="true" className="animate-spin" size={18} />
            Saving profile...
          </>
        ) : (
          <>
            <Save aria-hidden="true" size={18} />
            Save profile
          </>
        )}
      </Button>
    </form>
  );
}
