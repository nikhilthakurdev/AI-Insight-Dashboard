export type RiskLevel = 'low' | 'medium' | 'high';

export interface DocumentSummaryRequest {
  content: string;
  /** Optional business or financial context to guide the summary. */
  context?: string;
}

export interface DocumentSummary {
  summary: string;
  bullets: string[];
  confidence: number;
}

export interface ActionItem {
  id: string;
  description: string;
  riskLevel: RiskLevel;
  dueDate?: string;
  owner?: string;
}

export interface ActionItemExtractionRequest {
  content: string;
  /** Optional examples to use for few-shot prompting. */
  examplesJson?: string;
}

export interface ActionItemExtractionResult {
  items: ActionItem[];
}

export interface AiJsonResponse<T> {
  schemaVersion: string;
  data: T;
}

export function buildSummarySystemPrompt(): string {
  return [
    'You are a Senior Financial Auditor specializing in municipal budgeting and long-term planning.',
    'You read financial PDFs and produce concise, decision-ready summaries.',
  ].join(' ');
}

export function buildActionItemsSystemPrompt(): string {
  return [
    'You are a Senior Financial Auditor and risk analyst.',
    'Identify concrete action items and risks strictly as JSON matching the provided schema.',
  ].join(' ');
}

export function buildSummaryUserPrompt(request: DocumentSummaryRequest): string {
  const context = request.context?.trim();

  return [
    'Summarize the following financial document for an executive audience.',
    context ? `Context: ${context}` : undefined,
    'Document:',
    request.content,
  ]
    .filter(Boolean)
    .join('\n\n');
}

export function buildActionItemsUserPrompt(
  request: ActionItemExtractionRequest,
): string {
  const base = [
    'From the following document, extract actionable follow-ups and risks.',
    'Respond only with valid JSON that matches the agreed schema.',
  ];

  if (request.examplesJson?.trim()) {
    base.push('Here are example action items in the target JSON shape:');
    base.push(request.examplesJson.trim());
  }

  base.push('Document:');
  base.push(request.content);

  return base.join('\n\n');
}

/**
 * Placeholder that mimics a JSON-mode LLM response so the
 * frontend can be wired before real model integration.
 */
export function mockSummarization(
  request: DocumentSummaryRequest,
): AiJsonResponse<DocumentSummary> {
  const firstSentence = request.content.split(/[.!?]/)[0]?.trim() ?? '';

  return {
    schemaVersion: '1.0.0',
    data: {
      summary:
        firstSentence ||
        'This is a mock summary. Connect a real LLM to replace it.',
      bullets: [
        'Key figures and trends highlighted for portfolio demo.',
        'Replace mock implementation with OpenAI or Groq-backed service.',
      ],
      confidence: 0.5,
    },
  };
}

export function mockActionItems(
  request: ActionItemExtractionRequest,
): AiJsonResponse<ActionItemExtractionResult> {
  const baseId = Math.abs(hashString(request.content)).toString(36);

  return {
    schemaVersion: '1.0.0',
    data: {
      items: [
        {
          id: `${baseId}-1`,
          description:
            'Review budget variance for the current fiscal year and validate assumptions.',
          riskLevel: 'medium',
          dueDate: new Date().toISOString().slice(0, 10),
        },
        {
          id: `${baseId}-2`,
          description:
            'Prepare a risk mitigation plan for revenue shortfall scenarios.',
          riskLevel: 'high',
        },
      ],
    },
  };
}

function hashString(value: string): number {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    const char = value.charCodeAt(index);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }

  return hash;
}

