import { Component, OnInit, inject, signal } from '@angular/core';
import { FinancaService, Financa } from '../financa-service';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-financas',
  imports: [FormsModule, CurrencyPipe, DatePipe],
  templateUrl: './financas.html',
  styleUrl: './financas.css',
})
export class Financas implements OnInit {
  private api = inject(FinancaService);

  financas = signal<Financa[]>([]);
  carregando = signal(false);
  salvando = signal(false);
  erro = signal('');

  // binding do formulário
  titulo = signal('');
  entradaDinheiro = signal(false);
  data = signal(this.hoje());
  tipo = signal('');
  valor = signal<number | null>(null);

  ngOnInit() { this.carregar(); }

  private hoje(): string {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 10);
  }

  private msg(e: any, padrao: string): string {
    return e?.error?.error ?? e?.message ?? padrao;
  }

  carregar() {
    this.carregando.set(true);
    this.api.listar().subscribe({
      next: xs => { this.financas.set(xs); this.carregando.set(false); },
      error: e => { this.erro.set(this.msg(e, 'Falha ao carregar')); this.carregando.set(false); }
    });
  }

  criar() {
    if (!this.titulo() || !this.data() || !this.tipo() || this.valor() == null) return;

    this.erro.set('');
    const financa: Financa = {
      titulo: this.titulo(),
      entradaDinheiro: this.entradaDinheiro(),
      data: this.data(),
      tipo: this.tipo(),
      valor: Number(this.valor())
    };

    this.salvando.set(true);
    this.api.criar(financa).subscribe({
      next: () => {
        this.titulo.set('');
        this.valor.set(null);
        this.tipo.set('');
        this.data.set(this.hoje());
        this.entradaDinheiro.set(false);
        this.salvando.set(false);
        this.carregar();
      },
      error: e => { this.erro.set(this.msg(e, 'Falha ao criar')); this.salvando.set(false); }
    });
  }

  excluir(id?: string) {
    if (!id) return;
    this.erro.set('');
    this.api.excluir(id).subscribe({
      next: () => this.carregar(),
      error: e => { this.erro.set(this.msg(e, 'Falha ao excluir')); this.carregar(); }
    });
  }
}