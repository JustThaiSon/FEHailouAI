import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneratorService } from '../generator.service';

@Component({
  selector: 'app-results',
  imports: [CommonModule],
  templateUrl: './results.component.html',
  styleUrl: './results.component.scss'
})
export class ResultsComponent implements OnInit, OnDestroy {
  private timeoutId: any;

  constructor(public generator: GeneratorService) {}

  ngOnInit() {
    this.generator.getListResult();
  }

  ngOnDestroy() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }

  public triggerPolling() {
    this.clearPolling();
    this.scheduleNextPoll();
  }

  private scheduleNextPoll() {
    const nextDelay = 5000 + Math.random() * 5000;
    this.timeoutId = setTimeout(() => {
      this.generator.getListResult();
      // Nếu còn kết quả chưa done thì tiếp tục polling
      const hasNotDone = this.generator.results.some(r => r.status !== 'done');
      if (hasNotDone) {
        this.scheduleNextPoll();
      } else {
        this.clearPolling();
      }
    }, nextDelay);
  }

  private clearPolling() {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  downloadResult(id: number, type: string) {
    alert(`Đang tải xuống ${type} #${id}...`);
  }
}
