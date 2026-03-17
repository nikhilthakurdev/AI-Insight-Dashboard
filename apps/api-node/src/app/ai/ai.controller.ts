import { Body, Controller, Post } from '@nestjs/common';
import {
  ActionItemExtractionRequest,
  ActionItemExtractionResult,
  AiJsonResponse,
  DocumentSummary,
  DocumentSummaryRequest,
} from 'ai-utils';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('summarize')
  summarize(
    @Body() body: DocumentSummaryRequest,
  ): AiJsonResponse<DocumentSummary> {
    return this.aiService.summarize(body);
  }

  @Post('action-items')
  extractActionItems(
    @Body() body: ActionItemExtractionRequest,
  ): AiJsonResponse<ActionItemExtractionResult> {
    return this.aiService.extractActionItems(body);
  }
}
