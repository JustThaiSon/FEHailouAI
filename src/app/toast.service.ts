import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toastSubject = new BehaviorSubject<ToastMessage | null>(null);
  toast$ = this.toastSubject.asObservable();

  show(message: string, type: 'success' | 'error' = 'success', duration = 2500) {
    this.toastSubject.next({ message, type });
    setTimeout(() => this.toastSubject.next(null), duration);
  }
}

export interface ToastMessage {
  message: string;
  type: 'success' | 'error';
}
