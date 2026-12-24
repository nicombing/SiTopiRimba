import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type {
  Invoice,
  Project,
  ProjectDetail,
  ProjectStep,
  ProjectSummary,
  ProjectUpdate,
} from "./types";

export const PHOTO_BUCKET = "project-photos";

export const getUser = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
});

export async function requireUser() {
  const user = await getUser();
  if (!user) redirect("/portal/login");
  return user;
}

export const isStaff = cache(async (email: string | undefined): Promise<boolean> => {
  if (!email) return false;
  const supabase = await createClient();
  const { data } = await supabase
    .from("staff")
    .select("id")
    .ilike("email", email)
    .maybeSingle();
  return Boolean(data);
});

/** Re-verifies admin access close to the data. Use in every admin page and action. */
export async function requireAdmin() {
  const user = await requireUser();
  if (!(await isStaff(user.email))) redirect("/portal");
  return user;
}

export async function listProjects(): Promise<ProjectSummary[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*, project_steps(status)")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);

  return (data ?? []).map((row) => {
    const { project_steps, ...project } = row as Project & {
      project_steps: { status: string }[];
    };
    return {
      ...project,
      steps_total: project_steps.length,
      steps_done: project_steps.filter((s) => s.status === "done").length,
    };
  });
}

export async function getProjectDetail(
  id: string
): Promise<ProjectDetail | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const supabase = await createClient();

  const { data: project, error } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!project) return null;

  const [steps, updates, invoices] = await Promise.all([
    supabase
      .from("project_steps")
      .select("*")
      .eq("project_id", id)
      .order("position"),
    supabase
      .from("project_updates")
      .select("*")
      .eq("project_id", id)
      .order("created_at", { ascending: false }),
    supabase
      .from("invoices")
      .select("*")
      .eq("project_id", id)
      .order("created_at", { ascending: false }),
  ]);
  for (const result of [steps, updates, invoices]) {
    if (result.error) throw new Error(result.error.message);
  }

  const updateRows = (updates.data ?? []) as ProjectUpdate[];
  const allPaths = updateRows.flatMap((u) => u.photo_paths);
  const urlByPath = new Map<string, string>();
  if (allPaths.length > 0) {
    const { data: signed } = await supabase.storage
      .from(PHOTO_BUCKET)
      .createSignedUrls(allPaths, 60 * 60);
    signed?.forEach((s) => {
      if (s.path && s.signedUrl) urlByPath.set(s.path, s.signedUrl);
    });
  }

  return {
    project: project as Project,
    steps: (steps.data ?? []) as ProjectStep[],
    invoices: (invoices.data ?? []) as Invoice[],
    updates: updateRows.map((u) => ({
      ...u,
      photo_urls: u.photo_paths
        .map((p) => urlByPath.get(p))
        .filter((url): url is string => Boolean(url)),
    })),
  };
}
