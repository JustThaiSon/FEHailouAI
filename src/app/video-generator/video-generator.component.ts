import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneratorService } from '../generator.service';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-video-generator',
  imports: [CommonModule, FormsModule],
  templateUrl: './video-generator.component.html',
  styleUrl: './video-generator.component.scss'
})
export class VideoGeneratorComponent {
  videoPrompt = '';
  videoDuration = '3';
  videoQuality = '720p';
  loading = false;

  constructor(public generator: GeneratorService, private toast: ToastService) { }

  generateVideo() {
    if (!this.videoPrompt.trim()) {
      this.toast.show('Vui lòng nhập mô tả cho video!', 'error');
      return;
    }
    this.loading = true;
    const body = {
      prompt: this.videoPrompt,
    };
    this.generator.postVideoApi(body).subscribe({
      next: (res) => {
        this.generator.addHistory(res.images[0].desc, 'video');
        this.toast.show('Video đã được tạo thành công!', 'success');
        this.loading = false;
        this.videoPrompt = '';
      },
      error: () => {
        this.toast.show('Lỗi khi gọi API tạo video!', 'error');
        this.loading = false;
      }
    });
  }
}
