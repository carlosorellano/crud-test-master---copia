import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-dialog',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h2>Crear Post</h2>
    <div >
      <label >Título</label><br />
      <input  [(ngModel)]="data.title" placeholder="Título" />
    </div>
    <div >
      <label >Contenido</label><br />
      <textarea  [(ngModel)]="data.body" placeholder="Contenido" ></textarea>
    </div>
    <div >
      <button (click)="cancel.emit()">Cancelar</button>
      <button (click)="save.emit(data)">Guardar</button>
    </div>
  `
})
export class PostDialogComponent {
  @Input() data = { title: '', body: '' };
  @Output() save = new EventEmitter<{ title: string; body: string }>();
  @Output() cancel = new EventEmitter<void>();
}