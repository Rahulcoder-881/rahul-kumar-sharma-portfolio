"use server";

import { revalidatePath } from "next/cache";
import { assertAdminApi } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/env";
import { getPrisma } from "@/lib/prisma";
import {
  certificationSchema,
  educationSchema,
  experienceSchema,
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
  if (!session) {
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
    if (id) {
      await gate.prisma.project.update({ where: { id }, data });
    } else {
      await gate.prisma.project.create({ data });
    }
    revalidateAll();
    revalidatePath(`/projects/${data.slug}`);
    return { success: true, message: id ? "Project updated." : "Project created." };
  } catch (error) {
    console.error("[saveProjectAction]", error);
    return {
      success: false,
      message: "Failed to save project. Ensure the slug is unique.",
    };
  }
}

export async function deleteProjectAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  if (!id) return { success: false, message: "Invalid project ID." };

  try {
    await gate.prisma.project.delete({ where: { id } });
    revalidateAll();
    return { success: true, message: "Project deleted." };
  } catch {
    return { success: false, message: "Failed to delete project." };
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
  } catch {
    return { success: false, message: "Failed to save skill. Skill name must be unique." };
  }
}

export async function deleteSkillAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  try {
    await gate.prisma.skill.delete({ where: { id } });
    revalidateAll();
    return { success: true, message: "Skill deleted." };
  } catch {
    return { success: false, message: "Failed to delete skill." };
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
  } catch {
    return { success: false, message: "Failed to save education entry." };
  }
}

export async function deleteEducationAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  try {
    await gate.prisma.education.delete({ where: { id } });
    revalidateAll();
    return { success: true, message: "Education entry deleted." };
  } catch {
    return { success: false, message: "Failed to delete education entry." };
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
  } catch {
    return { success: false, message: "Failed to save experience entry." };
  }
}

export async function deleteExperienceAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  try {
    await gate.prisma.experience.delete({ where: { id } });
    revalidateAll();
    return { success: true, message: "Entry deleted." };
  } catch {
    return { success: false, message: "Failed to delete entry." };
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
  } catch {
    return { success: false, message: "Failed to save certification." };
  }
}

export async function deleteCertificationAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  try {
    await gate.prisma.certification.delete({ where: { id } });
    revalidateAll();
    return { success: true, message: "Certification deleted." };
  } catch {
    return { success: false, message: "Failed to delete certification." };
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
  } catch {
    return { success: false, message: "Failed to update message status." };
  }
}

export async function deleteMessageAction(id: string): Promise<ActionResult> {
  const gate = await ensureAdminAndDb();
  if (!gate.ok) return gate.result;
  try {
    await gate.prisma.contactMessage.delete({ where: { id } });
    revalidateAll();
    return { success: true, message: "Message deleted." };
  } catch {
    return { success: false, message: "Failed to delete message." };
  }
}
