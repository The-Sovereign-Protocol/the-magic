import { getCategory, PromptData } from './data';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function numbered(value: string): string {
  const lines = value
    .split('\n')
    .map((line) => line.trim().replace(/^[-•\d.)\s]+/, ''))
    .filter(Boolean);
  return lines.map((line, index) => `${index + 1}. ${line}`).join('\n');
}

export function buildPrompt(data: PromptData, concise = false): string {
  const category = getCategory(data.category);
  const role = data.role.trim() || category.role;
  const goal = data.goal.trim();
  const context = data.context.trim() || 'No additional context was supplied. State reasonable assumptions and identify information that would materially improve the answer.';
  const requirements = data.requirements.trim() || 'Stay within the stated scope. Do not invent facts, sources, capabilities, or completed actions. Ask about critical ambiguities instead of hiding them.';
  const output = data.output.trim() || category.defaultOutput;
  const procedure = data.procedure.trim() || category.defaultProcedure;
  const quality = data.quality.trim() || category.defaultQuality;

  if (concise) {
    return [
      `Role: ${role}`,
      `Task: ${goal}`,
      `Context: ${context}`,
      data.audience.trim() ? `Audience: ${data.audience.trim()}` : '',
      `Requirements: ${requirements}`,
      data.tone.trim() ? `Tone: ${data.tone.trim()}` : '',
      `Return: ${output}`,
      `Before finalising: ${quality}`,
    ].filter(Boolean).join('\n\n');
  }

  const sections: { tag: string; title: string; body: string }[] = [
    { tag: 'role', title: 'Role', body: role },
    { tag: 'objective', title: 'Objective', body: goal },
    { tag: 'context', title: 'Context and source material', body: context },
  ];

  if (data.audience.trim()) {
    sections.push({ tag: 'audience', title: 'Audience', body: data.audience.trim() });
  }

  sections.push(
    { tag: 'requirements', title: 'Requirements and constraints', body: requirements },
    { tag: 'procedure', title: 'Procedure', body: numbered(procedure) },
  );

  if (data.tone.trim()) {
    sections.push({ tag: 'tone', title: 'Tone and language', body: data.tone.trim() });
  }

  sections.push(
    { tag: 'output_format', title: 'Output format', body: output },
    {
      tag: 'quality_check',
      title: 'Quality check',
      body: `Before finalising, verify the result against these criteria:\n${quality.split('\n').filter(Boolean).map((line) => `- ${line.replace(/^[-•]\s*/, '')}`).join('\n')}\n- If important information is missing, state the gap or ask a focused question rather than inventing it.`,
    },
  );

  if (data.model === 'claude') {
    return sections
      .map(({ tag, body }) => `<${tag}>\n${escapeXml(body)}\n</${tag}>`)
      .join('\n\n');
  }

  if (data.model === 'open') {
    return sections
      .map(({ title, body }) => `[${title.toUpperCase()}]\n${body}`)
      .join('\n\n');
  }

  return sections
    .map(({ title, body }) => `## ${title}\n${body}`)
    .join('\n\n');
}

export interface QualityCheck {
  id: string;
  label: string;
  detail: string;
  passed: boolean;
  field: keyof PromptData;
  advanced?: boolean;
}

export function getQualityChecks(data: PromptData): QualityCheck[] {
  return [
    {
      id: 'goal',
      label: 'Clear objective',
      detail: data.goal.trim().length >= 12 ? 'The task has a specific outcome.' : 'Describe the outcome you want, not just a broad topic.',
      passed: data.goal.trim().length >= 12,
      field: 'goal',
    },
    {
      id: 'context',
      label: 'Useful context',
      detail: data.context.trim().length >= 15 ? 'Background or source material is included.' : 'Add background, evidence, or an explicit “no context” instruction.',
      passed: data.context.trim().length >= 15,
      field: 'context',
    },
    {
      id: 'requirements',
      label: 'Explicit constraints',
      detail: data.requirements.trim().length >= 5 ? 'Boundaries and non-negotiables are stated.' : 'Add limits such as scope, length, budget, or sources.',
      passed: data.requirements.trim().length >= 5,
      field: 'requirements',
    },
    {
      id: 'output',
      label: 'Defined deliverable',
      detail: data.output.trim().length >= 5 ? 'The result and its structure are described.' : 'Describe the format, sections, length, or structure you expect.',
      passed: data.output.trim().length >= 5,
      field: 'output',
    },
    {
      id: 'quality',
      label: 'Personal success criteria',
      detail: data.quality.trim().length >= 5 ? 'Your own acceptance criteria are included.' : 'Built-in checks are present; add your own in Advanced mode.',
      passed: data.quality.trim().length >= 5,
      field: 'quality',
      advanced: true,
    },
  ];
}

export function promptToText(data: PromptData, concise: boolean): string {
  return buildPrompt(data, concise);
}

export function downloadFile(filename: string, content: string, type: string): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export async function copyText(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  const successful = document.execCommand('copy');
  textarea.remove();
  if (!successful) throw new Error('Copy failed');
}