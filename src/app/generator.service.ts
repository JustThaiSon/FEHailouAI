import { Injectable } from '@angular/core';
import { ApiService, ApiImageItem } from './api.service';

export interface HistoryItem {
    prompt: string;
    type: 'image' | 'video';
    timestamp: string;
}

export interface ResultItem {
    id: number;
    type: 'image' | 'video';
    prompt: string;
    settings: string;
    status: 'processing' | 'done';
    cover?: string;
    download?: string;
}

@Injectable({ providedIn: 'root' })
export class GeneratorService {
    history: HistoryItem[] = [];
    results: ResultItem[] = [];
    resultCounter = 0;

    constructor(private api: ApiService) { }

    postImageApi(body: any) {
        return this.api.postImage(body);
    }
    postVideoApi(body: any) {
        return this.api.PostVideo(body);
    }
    addHistory(prompt: string, type: 'image' | 'video') {
        const timestamp = new Date().toLocaleString('vi-VN');
        this.history.unshift({
            prompt: prompt.substring(0, 50) + (prompt.length > 50 ? '...' : ''),
            type,
            timestamp
        });
        if (this.history.length > 10) {
            this.history = this.history.slice(0, 10);
        }
    }

    addResult(type: 'image' | 'video', prompt: string, settings: string) {
        this.resultCounter++;
        const item: ResultItem = {
            id: this.resultCounter,
            type,
            prompt,
            settings,
            status: 'processing'
        };
        this.results.unshift(item);
        return item;
    }

    markResultDone(id: number) {
        const item = this.results.find(r => r.id === id);
        if (item) item.status = 'done';
    }

    getListResult() {
        this.api.getImages().subscribe(res => {
            this.results = res.images.map((img, idx) => {
                const isProcessing = !img.id || !img.desc || !img.cover || !img.download;
                return {
                    id: idx + 1,
                    type: 'image',
                    prompt: img.desc,
                    settings: '',
                    status: isProcessing ? 'processing' : 'done',
                    cover: img.cover,
                    download: img.download
                };
            });
        });
    }
}
