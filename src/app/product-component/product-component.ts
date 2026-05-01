import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

import { Product } from '../product';
import { ProductService } from '../product-service';

@Component({
  selector: 'app-product-component',
  standalone: false,
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})

export class ProductComponent implements OnInit {
  formGroupProduct: FormGroup;
  products = signal<Product[]>([]);
  isEditing: boolean = false;

  constructor(private formBuilder: FormBuilder, private service: ProductService) {
    this.formGroupProduct = this.formBuilder.group({
      id: [''],
      name: [''],
      description: [''],
      price: [''],
    });
  };

  ngOnInit(): void {
    this.service.getAllProducts().subscribe({
      next: json => this.products.set(json)
    });
  }

  delete(product: Product) {
    this.service.delete(product).subscribe(
      {
        next: () => { this.products.update(products => products.filter(p => p.id !== product.id)); }
      })
  }

  update() {
    this.service.update(this.formGroupProduct.value).subscribe(
      {
        next: json => {
          this.products.update(products => products.map(p => p.id === json.id ? json : p));
          this.isEditing = false;
          this.formGroupProduct.reset();
        }
      }
    )
  }

  onClickUpdate(product: Product) {
    this.formGroupProduct.setValue(product);
    this.isEditing = true;
  }

  save() {
    this.service.save(this.formGroupProduct.value).subscribe({
      next: json => {
        // this.products.update(json);
        this.products.update(products => [...products, json]);
        this.formGroupProduct.reset();
      }
    });
  }
}
