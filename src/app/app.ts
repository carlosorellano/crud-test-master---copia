import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Jsonplaceholder } from './jsonplaceholder';
import { Post } from './post.module';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, CommonModule, FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  post: Post[] = [];
  selectedPost: Post | null = null;

  creatingPost = false;
  newPost = { title: '', body: '' };

  constructor(
    private jsonplaceholder: Jsonplaceholder
  ) {}

  protected readonly title = signal('CRUD Test');

  ngOnInit(): void {
    this.getAllPosts();
  }

  getAllPosts() {
    this.jsonplaceholder.getPosts().subscribe((data: Post[]) => {
      this.post = data;
    });
  }

  startCreate() {
    this.creatingPost = true;
    this.newPost = { title: '', body: '' };
  }

  saveNewPost() {
    this.jsonplaceholder.addPost(this.newPost).subscribe(post => {
      this.post.unshift(post);
      this.creatingPost = false;
      this.newPost = { title: '', body: '' };
    });
  }

  cancelCreate() {
    this.creatingPost = false;
    this.newPost = { title: '', body: '' };
  }

  editPost(post: Post) {
    this.selectedPost = { ...post }; // Copia para editar
  }

  updatePost() {
    if (this.selectedPost) {
      this.jsonplaceholder.updatePost(this.selectedPost).subscribe(updated => {
        const idx = this.post.findIndex(p => p.id === updated.id);
        if (idx > -1) this.post[idx] = updated;
        this.selectedPost = null;
      });
    }
  }

  deletePost(id: number) {
    this.jsonplaceholder.deletePost(id).subscribe(() => {
      this.post = this.post.filter(p => p.id !== id);
    });
  }

  openCreateDialog() {
    this.creatingPost = true;
    this.newPost = { title: '', body: '' };
  }

  openEditDialog(post: Post) {
    this.selectedPost = { ...post };
  }
}


