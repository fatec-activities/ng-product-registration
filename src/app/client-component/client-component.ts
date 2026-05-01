
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Client } from '../client';
import { ClientService } from '../client-service';

@Component({
  selector: 'app-client-component',
  standalone: false,
  templateUrl: './client-component.html',
  styleUrl: './client-component.css',
})
export class ClientComponent implements OnInit {
  formGroupProduct: FormGroup;
  clients: Client[] = [];
  date: number[] = [];
  occupation: string[] = [];
  job: string[] = ["Empregado", "Desempregado", "Estudante"];

  constructor(private formBuilder: FormBuilder, private service: ClientService) {
    this.formGroupProduct = this.formBuilder.group({
      id: [],
      name: [],
      birth: [],
      bio: [],
      isDev: [false],
      isDesigner: [false],
      isManager: [false],
      sex: [],
      height: [],
    });

    this.loadBirthYears();
  }

  save() {
    this.service.save(this.formGroupProduct.value).subscribe({
      next: json => {
        this.clients.push(json);
        this.formGroupProduct.reset();
      }
    });
  }

  loadBirthYears() {
    const years: number[] = [];
    const currentYear = 2026;
    const startYear = 1920;

    for (let i = startYear; i <= currentYear; i++) {
      years.push(i);
    }

    this.date = years;
  }

  ngOnInit(): void {
    this.service.getAllProducts().subscribe({
      next: json => this.clients = json
    });
  }
}
