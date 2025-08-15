import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmpresasService } from '../services/empresas.service';
import { Empresa } from '../models/empresa.model';

@Component({
  selector: 'app-empresas-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section style="padding:16px">
      <h2>Empresas</h2>

      <form (ngSubmit)="criar()" #f="ngForm"
            style="margin:12px 0; display:flex; gap:8px; flex-wrap:wrap">
        <input placeholder="Nome" [(ngModel)]="form.nome" name="nome" required />
        <input placeholder="Domínio" [(ngModel)]="form.dominio" name="dominio" required />
        <button type="submit">Criar</button>
      </form>

      <ul *ngIf="empresas.length; else vazio">
        <li *ngFor="let e of empresas">
          <strong>{{ e.nome }}</strong> — {{ e.dominio }}
        </li>
      </ul>
      <ng-template #vazio><p>Nenhuma empresa ainda.</p></ng-template>
    </section>
  `
})
export class EmpresasPageComponent implements OnInit {
  private api = inject(EmpresasService);

  empresas: Empresa[] = []; 
  form: Empresa = { nome: '', dominio: '' }

  ngOnInit(): void {
    this.carregar();
  }

  carregar() {
    this.api.listar().subscribe({
      next: data => this.empresas = data,
      error: err => alert('Erro ao carregar empresas: ' + (err?.message || ''))
    });
  }

  criar() {
    this.api.criar(this.form).subscribe({
      next: _ => {
        this.form = { nome: '', dominio: '' };
        this.carregar();  
      },
      error: err => alert('Erro ao criar: ' + (err?.message || ''))
    });
  }
}
