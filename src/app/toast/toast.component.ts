import { Component, Input, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, ToastMessage } from '../toast.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="toast" class="toast" [ngClass]="{ show: toast, error: toast.type === 'error' }">
      {{ toast.message }}
    </div>
  `,
  styleUrl: '../app.component.scss'
})
export class ToastComponent implements OnDestroy {
  toast: ToastMessage | null = null;
  private sub: Subscription;

  constructor(private toastService: ToastService) {
    this.sub = this.toastService.toast$.subscribe(t => this.toast = t);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
