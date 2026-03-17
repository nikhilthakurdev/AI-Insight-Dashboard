import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import {
  CompactType,
  DisplayGrid,
  GridsterConfig,
  Gridster,
  GridsterItem,
  GridsterItemConfig,
} from 'angular-gridster2';

@Component({
  selector: 'ai-dashboard',
  standalone: true,
  imports: [CommonModule, Gridster, GridsterItem],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  readonly options = signal<GridsterConfig>({
    draggable: {
      enabled: true,
    },
    resizable: {
      enabled: true,
    },
    pushItems: true,
    displayGrid: DisplayGrid.OnDragAndResize,
    compactType: CompactType.CompactUp,
    minCols: 6,
    minRows: 4,
    margin: 8,
  });

  readonly widgets = signal<(GridsterItemConfig & { id: string })[]>([
    { x: 0, y: 0, cols: 3, rows: 2, id: 'summary' },
    { x: 3, y: 0, cols: 3, rows: 2, id: 'actions' },
  ]);

  readonly widgetCards = computed(() => this.widgets().map((item) => item.id));
}
