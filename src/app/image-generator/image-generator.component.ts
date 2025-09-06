import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneratorService } from '../generator.service';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-image-generator',
  imports: [CommonModule, FormsModule],
  templateUrl: './image-generator.component.html',
  styleUrl: './image-generator.component.scss'
})
export class ImageGeneratorComponent {
  @Input() resultsComponent?: any;
  imagePrompt = '';
  imageStyle = 'realistic';
  imageSize = '1024x1024';
  loading = false;

  constructor(public generator: GeneratorService, private toast: ToastService) { }

  generateImage() {
    if (!this.imagePrompt.trim()) {
      this.toast.show('Vui lòng nhập mô tả cho ảnh!', 'error');
      return;
    }
    this.loading = true;
    const body = {
      desc: this.imagePrompt,
      useOriginPrompt: false,
      fileList: [],
      modelID: 'image-01',
      aspectRatio: '16:9',
      quantity: '1'
    };
    this.generator.postImageApi(body).subscribe({
      next: (res: any) => {
        if (this.resultsComponent && this.resultsComponent.triggerPolling) {
          this.resultsComponent.triggerPolling();
        }
        this.generator.results.unshift({
          id: res.data.id,
          type: 'image',
          prompt: this.imagePrompt,
          settings: 'image-01, 16:9',
          status: 'processing',
        });
        this.generator.addHistory(this.imagePrompt, 'image');
        this.toast.show('Ảnh đã được tạo thành công!', 'success');
        this.loading = false;
        this.imagePrompt = '';
      },
      error: () => {
        this.toast.show('Lỗi khi gọi API tạo ảnh!', 'error');
        this.loading = false;
      }
    });
  }
}
