import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ApiImageItem {
    id: string;
    desc: string;
    cover: string;
    download: string;
}

export interface ApiImageResponse {
    requestId: string;
    images: ApiImageItem[];
}

@Injectable({ providedIn: 'root' })
export class ApiService {
    constructor(private http: HttpClient) { }

    getImages(): Observable<ApiImageResponse> {
        return this.http.get<ApiImageResponse>('https://localhost:7015/api/Generate?type=next&currentID=0&limit=9&filterType=1&scene=create');
    }

    postImage(body: any): Observable<ApiImageResponse> {
        return this.http.post<ApiImageResponse>('https://localhost:7015/api/Generate/image', body);
    }
    PostVideo(prompt: string): Observable<ApiImageResponse> {
        const body = {
            desc: prompt,        
            useOriginPrompt: false,
            fileList: [],
            modelID: "23200",
            quantity: "1",
            extra: {
                promptStruct: {
                    value: [
                        {
                            type: "paragraph",
                            children: [
                                {
                                    text: prompt 
                                }
                            ]
                        }
                    ],
                    length: prompt.length,
                    plainLength: prompt.length,
                    rawLength: prompt.length
                }
            },
            templateID: "",
            durationType: 1,
            resolutionType: 3
        };

        return this.http.post<ApiImageResponse>(
            'https://localhost:7015/api/Generate/video',
            body,
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
    }
}
