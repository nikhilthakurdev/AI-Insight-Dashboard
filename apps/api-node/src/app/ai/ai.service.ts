import { Injectable } from '@nestjs/common';
import {
  ActionItemExtractionRequest,
  ActionItemExtractionResult,
  AiJsonResponse,
  DocumentSummary,
  DocumentSummaryRequest,
  mockActionItems,
  mockSummarization,
} from 'ai-utils';

@Injectable()
export class AiService {
  summarize(
    request: DocumentSummaryRequest,
  ): AiJsonResponse<DocumentSummary> {
    return mockSummarization(request);
  }

  extractActionItems(
    request: ActionItemExtractionRequest,
  ): AiJsonResponse<ActionItemExtractionResult> {
    return mockActionItems(request);
  }
}
