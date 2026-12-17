import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Post } from '../models/post';


@Service()
export class Posts {
    private http = inject(HttpClient);
    private apiUrl = "http://localhost:5089/api/posts";
    getPosts() {
        return this.http.get<Post[]>(this.apiUrl);
    }

}
