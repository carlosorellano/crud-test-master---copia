import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from './post.module';

@Injectable({
  providedIn: 'root'
})
export class Jsonplaceholder {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';

  constructor(private http: HttpClient) {}
  
  getPosts(): Observable<Post[]> { 
    return this.http.get<Post[]>(this.apiUrl);
  }

  addPost(post: { title: string; body: string }): Observable<Post> {
    return this.http.post<Post>(this.apiUrl, post);
   }

  updatePost(post: { id: number; title: string; body: string }): Observable<Post> { 
    const url = `${this.apiUrl}/${post.id}`;
    return this.http.put<Post>(url, post);
  }

  deletePost(id: number): Observable<Post> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<Post>(url);
  }


}
