"use client";

import {
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Layers,
  Layout,
  Palette,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";

const ICON_MAP = {
  terminal: Terminal,
  cpu: Cpu,
  braces: Braces,
  code: Code2,
  "file-code": FileCode2,
  globe: Globe,
  palette: Palette,
  layers: Layers,
  layout: Layout,
  server: Server,
  database: Database,
  "hard-drive": HardDrive,
  "git-branch": GitBranch,
  github: Github,
  wrench: Wrench,
  sparkles: Sparkles,
  smartphone: Smartphone,
} as const;

export function SkillIcon({
  iconKey,
  className = "h-5 w-5",
}: {
  iconKey: string;
  className?: string;
}) {
  const Icon = ICON_MAP[iconKey as keyof typeof ICON_MAP] ?? Code2;
  return <Icon className={className} aria-hidden="true" />;
}
