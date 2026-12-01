import { Injectable, Type, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Financa {
  _id?: string,
  titulo: string,
  entradaDinheiro: boolean,
  data: string | Date,
  tipo: string,
  valor: number
}


@Injectable({
  providedIn: 'root',
})

export class FinancaService {
  private http = inject(HttpClient);
  private base = "http://localhost:3000/financas";

  listar(): Observable<Financa[]> {
    return this.http.get<Financa[]>(this.base);
  }

  criar(financa: Financa): Observable<Financa>{
    console.log(financa);
    return this.http.post<Financa>(this.base, financa);
  }

  excluir(id: String){
    return this.http.delete(`${this.base}/${id}`);
  }

}
