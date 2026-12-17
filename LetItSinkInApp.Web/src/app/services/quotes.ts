import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Quote } from '../models/quote';

@Service()
export class Quotes {
    private http = inject(HttpClient);
    private apiUrl = "http://localhost:5089/api/quotes/today";
    getToday() {
        return this.http.get<Quote>(this.apiUrl);
    }
}
