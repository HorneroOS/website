// Bilingual message catalog for AgentDocsBar (For Humans / For Agents).
import type { Locale } from '../ui';

const es = {
  regionAria: 'Contexto de documentación para humanos y agentes',
  modeGroupAria: 'Modo de lectura de la documentación',
  forHumans: 'Para humanos',
  forAgents: 'Para agentes',
  alternateMarkdownTitle: (pageTitle: string) => `${pageTitle} (Markdown)`,
  llmsIndexTitle: 'Índice llms.txt de HorneroOS',
  quickLinksAria: 'Enlaces legibles por máquina',
  markdownPill: 'Markdown (.md)',
  copyForLlm: 'Copiar para LLM',
  panelAria: (pageTitle: string) => `Contexto Markdown listo para agentes: ${pageTitle}`,
  eyebrow: 'llmstxt.org v2.1 · Contexto para agentes',
  panelDescBefore: 'Espejo Markdown limpio de ',
  panelDescAfter:
    ', sin barras de navegación, SVGs ni controles interactivos. Ideal para pegar en un asistente o leer desde un agente.',
  copyMarkdown: 'Copiar Markdown',
  copyCurl: 'Copiar curl',
  copyAgentPrompt: 'Copiar prompt',
  openRawMd: 'Abrir .md',
  thisPageLabel: 'Esta página (.md)',
  siteIndexLabel: 'Índice del sitio (v2.1)',
  fullContextLabel: 'Contexto completo',
  previewPrefix: 'Vista previa:',
  previewLoading: 'Cargando Markdown...',
  previewIdle: 'Cambiá a "Para agentes" para cargar el espejo Markdown.',
  previewMeta: (lines: number, kib: string) => `${lines} líneas · ${kib} KiB`,
  previewUnavailable: 'No disponible',
  previewError: (mdPath: string) => `No se pudo cargar ${mdPath}. Abrí ${mdPath} directamente.`,
  previewAria: (mdPath: string) => `Vista previa en Markdown de ${mdPath}`,
  copiedMd: 'Copiado .md',
  copied: 'Copiado',
  copyFailed: 'Error al copiar',
  openMdFallback: 'Abrir .md',
  statusCopiedMd: 'Markdown de la página copiado al portapapeles',
  statusCopiedText: 'Copiado al portapapeles',
  agentPrompt: (mdUrl: string, llmsUrl: string) =>
    `Leé ${mdUrl} (y ${llmsUrl} para el índice completo de HorneroOS) antes de responder preguntas o escribir comandos/configuración para HorneroOS.`,
};

export type Messages = typeof es;

const en: Messages = {
  regionAria: 'Documentation context for humans and agents',
  modeGroupAria: 'Documentation reading mode',
  forHumans: 'For Humans',
  forAgents: 'For Agents',
  alternateMarkdownTitle: (pageTitle: string) => `${pageTitle} (Markdown)`,
  llmsIndexTitle: 'HorneroOS llms.txt index',
  quickLinksAria: 'Machine-readable documentation links',
  markdownPill: 'Markdown (.md)',
  copyForLlm: 'Copy for LLM',
  panelAria: (pageTitle: string) => `Agent-ready Markdown context for ${pageTitle}`,
  eyebrow: 'llmstxt.org v2.1 · Agent-Ready Context',
  panelDescBefore: 'Clean Markdown mirror for ',
  panelDescAfter:
    ', stripped of navigation chrome, SVGs, and interactive controls. Ready to paste into an assistant or fetch from an agent.',
  copyMarkdown: 'Copy Markdown',
  copyCurl: 'Copy curl',
  copyAgentPrompt: 'Copy agent prompt',
  openRawMd: 'Open raw .md',
  thisPageLabel: 'This page (.md)',
  siteIndexLabel: 'Site index (v2.1)',
  fullContextLabel: 'Full context',
  previewPrefix: 'Preview:',
  previewLoading: 'Loading Markdown...',
  previewIdle: 'Switch to "For Agents" to load the Markdown mirror.',
  previewMeta: (lines: number, kib: string) => `${lines} lines · ${kib} KiB`,
  previewUnavailable: 'Unavailable',
  previewError: (mdPath: string) => `Unable to load ${mdPath}. Open ${mdPath} directly.`,
  previewAria: (mdPath: string) => `Markdown preview of ${mdPath}`,
  copiedMd: 'Copied .md',
  copied: 'Copied',
  copyFailed: 'Copy failed',
  openMdFallback: 'Open .md',
  statusCopiedMd: 'Copied page Markdown to clipboard',
  statusCopiedText: 'Copied to clipboard',
  agentPrompt: (mdUrl: string, llmsUrl: string) =>
    `Read ${mdUrl} (and ${llmsUrl} for the full HorneroOS index) before answering questions or writing commands and configuration for HorneroOS.`,
};

export const messages: Record<Locale, Messages> = { es, en };
