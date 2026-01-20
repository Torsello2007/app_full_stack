import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class TaskService {
  // Ho aggiunto /tasks alla fine dell'URL, senza lo slash finale
  private url = "https://studious-space-disco-v6574gw45rx2xpgw-5000.app.github.dev/tasks";

  constructor(private http: HttpClient) { }

  getLista() { 
    return this.http.get<any[]>(this.url); 
  }
  
  aggiungi(title: string) { 
    return this.http.post(this.url, { title }); 
  }
  
  elimina(id: number) { 
    // Risultato: .../tasks/ID
    return this.http.delete(`${this.url}/${id}`); 
  }
  
  svuota() { 
    // Risultato: .../tasks/clear
    return this.http.delete(`${this.url}/clear`); 
  }
}