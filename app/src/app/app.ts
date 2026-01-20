import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from './services/task'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit { 
  lista = signal<any[]>([]);
  nuovoTask = signal('');

  constructor(private taskService: TaskService) {}

  ngOnInit() { this.caricaLista(); }

  caricaLista() {
    this.taskService.getLista().subscribe((dati) => this.lista.set(dati));
  }

  aggiungi() {
    const val = this.nuovoTask().trim();
    if (!val) return;
    this.taskService.aggiungi(val).subscribe(() => {
      this.nuovoTask.set('');
      this.caricaLista();
    });
  }

  elimina(id: number) {
    this.taskService.elimina(id).subscribe(() => this.caricaLista());
  }

  svuotaTutto() {
    this.taskService.svuota().subscribe(() => this.caricaLista());
  }
}