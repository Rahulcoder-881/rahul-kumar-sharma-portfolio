"use server";

import { revalidatePath } from "next/cache";
import { assertAdminApi } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/env";
import { getPrisma } from "@/lib/prisma";
import { getPrismaErrorCode } from "@/lib/security";
import {
  certificationSchema,
  educationSchema,
  experienceSchema,
  idSchema,
  messageStatusSchema,
  profileSchema,
  projectSchema,
  skillSchema,
} from "@/lib/validations";

export interface ActionResult {
  success: boolean;
  message: string;
}

async function ensureAdminAndDb(): Promise<
  | { ok: true; prisma: NonNullable<ReturnType<typeof getPrisma>> }
  | { ok: false; result: ActionResult }
> {
  const session = await assertAdminApi();
  if (!session || session.role !== "ADMIN") {
    return {
      ok: false,
      result: { success: false, message: "Unauthorized. Please sign in again." },
    };
  }
  const prisma = getPrisma();
  if (!isDatabaseConfigured() || !prisma) {
    return {
      ok: false,
      result: {
        success: false,
        message: "DATABASE_URL is not configured yet. Connect Supabase PostgreSQL in .env to save changes.",
      },
    };
  }
  return { ok: true, prisma };
}

function validateId(id: string): string | null {
  const parsed = idSchema.safeParse(id);
  return parsed.success ? parsed.data : null;
}

function revalidateAll() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/profile");
  revalidatePath("/admin/projects");
  revalidatePath("/admin/skills");
  revalidatePath("/admin/education");
  revalidatePath("/admin/experience");
  revalidatePath("/admin/certifications");
  revalidatePath("/admin/messages");
  revalidatePath("/sitemap.xml");
}

function mapMutationError(error: unknown, fallback: string, uniqueMessage?: string): string {
  const code = getPrismaErrorCode(error);
  if (code === "P2002" && uniqueMessage) return uniqueMessage;
  if (code === "P2025") return "Record no longer exists.";
  return fallback;
}

export async function updateProfileAction(raw: unknown): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;

  const parsed = profileSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid profile data.",
    };
  }

  try {
    await gate.prisma.profile.upsert({
      where: { slug: "primary" },
      update: parsed.data,
      create: { slug: "primary", ...parsed.data },
    });
    revalidateAll();
    return { success: true, message: "Profile updated successfully." };
  } catch (error) {
    console.error("[updateProfileAction]", error);
    return { success: false, message: "Failed to save profile changes." };
  }
}

export async function saveProjectAction(raw: unknown): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;

  const parsed = projectSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid project data.",
    };
  }

  const { id, ...data } = parsed.data;
  try {
    let previousSlug: string | null = null;
    if (id) {
      const existing = await gate.prisma.project.findUnique({
        where: { id },
        select: { slug: true },
      });
      if (!existing) {
        return { success: false, message: "Project not found." };
      }
      previousSlug = existing.slug;
      await gate.prisma.project.update({ where: { id }, data });
    } else {
      await gate.prisma.project.create({ data });
    }
    revalidateAll();
    revalidatePath(`/projects/${data.slug}`);
    if (previousSlug && previousSlug !== data.slug) {
      revalidatePath(`/projects/${previousSlug}`);
    }
    return { success: true, message: id ? "Project updated." : "Project created." };
  } catch (error) {
    console.error("[saveProjectAction]", error);
    return {
      success: false,
      message: mapMutationError(
        error,
        "Failed to save project.",
        "A project with this slug already exists. Choose a unique slug."
      ),
    };
  }
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  const safeId = validateId(id);
  if (!safeId) return { success: false, message: "Invalid project ID." };

  try {
    const deleted = await gate.prisma.project.delete({
      where: { id: safeId },
      select: { slug: true },
    });
    revalidateAll();
    revalidatePath(`/projects/${deleted.slug}`);
    return { success: true, message: "Project deleted." };
  } catch (error) {
    console.error("[deleteProjectAction]", error);
    return {
      success: false,
      message: mapMutationError(error, "Failed to delete project."),
    };
  }
}

export async function saveSkillAction(raw: unknown): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;

  const parsed = skillSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid skill data.",
    };
  }

  const { id, ...data } = parsed.data;
  try {
    if (id) {
      await gate.prisma.skill.update({ where: { id }, data });
    } else {
      await gate.prisma.skill.create({ data });
    }
    revalidateAll();
    return { success: true, message: id ? "Skill updated." : "Skill added." };
  } catch (error) {
    console.error("[saveSkillAction]", error);
    return {
      success: false,
      message: mapMutationError(
        error,
        "Failed to save skill.",
        "A skill with this name already exists."
      ),
    };
  }
}

export async function deleteSkillAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  const safeId = validateId(id);
  if (!safeId) return { success: false, message: "Invalid skill ID." };

  try {
    await gate.prisma.skill.delete({ where: { id: safeId } });
    revalidateAll();
    return { success: true, message: "Skill deleted." };
  } catch (error) {
    console.error("[deleteSkillAction]", error);
    return {
      success: false,
      message: mapMutationError(error, "Failed to delete skill."),
    };
  }
}

export async function saveEducationAction(raw: unknown): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;

  const parsed = educationSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid education entry.",
    };
  }

  const { id, ...data } = parsed.data;
  try {
    if (id) {
      await gate.prisma.education.update({ where: { id }, data });
    } else {
      await gate.prisma.education.create({ data });
    }
    revalidateAll();
    return { success: true, message: id ? "Education entry updated." : "Education entry added." };
  } catch (error) {
    console.error("[saveEducationAction]", error);
    return {
      success: false,
      message: mapMutationError(error, "Failed to save education entry."),
    };
  }
}

export async function deleteEducationAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  const safeId = validateId(id);
  if (!safeId) return { success: false, message: "Invalid education ID." };

  try {
    await gate.prisma.education.delete({ where: { id: safeId } });
    revalidateAll();
    return { success: true, message: "Education entry deleted." };
  } catch (error) {
    console.error("[deleteEducationAction]", error);
    return {
      success: false,
      message: mapMutationError(error, "Failed to delete education entry."),
    };
  }
}

export async function saveExperienceAction(raw: unknown): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;

  const parsed = experienceSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid experience entry.",
    };
  }

  const { id, ...data } = parsed.data;
  try {
    if (id) {
      await gate.prisma.experience.update({ where: { id }, data });
    } else {
      await gate.prisma.experience.create({ data });
    }
    revalidateAll();
    return { success: true, message: id ? "Entry updated." : "Entry added." };
  } catch (error) {
    console.error("[saveExperienceAction]", error);
    return {
      success: false,
      message: mapMutationError(error, "Failed to save experience entry."),
    };
  }
}

export async function deleteExperienceAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  const safeId = validateId(id);
  if (!safeId) return { success: false, message: "Invalid experience ID." };

  try {
    await gate.prisma.experience.delete({ where: { id: safeId } });
    revalidateAll();
    return { success: true, message: "Entry deleted." };
  } catch (error) {
    console.error("[deleteExperienceAction]", error);
    return {
      success: false,
      message: mapMutationError(error, "Failed to delete entry."),
    };
  }
}

export async function saveCertificationAction(raw: unknown): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;

  const parsed = certificationSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid certification entry.",
    };
  }

  const { id, ...data } = parsed.data;
  try {
    if (id) {
      await gate.prisma.certification.update({ where: { id }, data });
    } else {
      await gate.prisma.certification.create({ data });
    }
    revalidateAll();
    return { success: true, message: id ? "Certification updated." : "Certification added." };
  } catch (error) {
    console.error("[saveCertificationAction]", error);
    return {
      success: false,
      message: mapMutationError(error, "Failed to save certification."),
    };
  }
}

export async function deleteCertificationAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  const safeId = validateId(id);
  if (!safeId) return { success: false, message: "Invalid certification ID." };

  try {
    await gate.prisma.certification.delete({ where: { id: safeId } });
    revalidateAll();
    return { success: true, message: "Certification deleted." };
  } catch (error) {
    console.error("[deleteCertificationAction]", error);
    return {
      success: false,
      message: mapMutationError(error, "Failed to delete certification."),
    };
  }
}

export async function updateMessageStatusAction(raw: unknown): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;

  const parsed = messageStatusSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, message: "Invalid message status request." };
  }

  try {
    await gate.prisma.contactMessage.update({
      where: { id: parsed.data.id },
      data: { status: parsed.data.status },
    });
    revalidateAll();
    return { success: true, message: `Message marked as ${parsed.data.status.toLowerCase()}.` };
  } catch (error) {
    console.error("[updateMessageStatusAction]", error);
    return {
      success: false,
      message: mapMutationError(error, "Failed to update message status."),
    };
  }
}

export async function deleteMessageAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  const safeId = validateId(id);
  if (!safeId) return { success: false, message: "Invalid message ID." };

  try {
    await gate.prisma.contactMessage.delete({ where: { id: safeId } });
    revalidateAll();
    return { success: true, message: "Message deleted." };
  } catch (error) {
    console.error("[deleteMessageAction]", error);
    return {
      success: false,
      message: mapMutationError(error, "Failed to delete message."),
    };
  }
}
