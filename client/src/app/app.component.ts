import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
    selector:'app-root',
    templateUrl:'./app.component.html'
})
export class AppComponent implements OnInit {
    products:any[] = [];
    filtered:any[] = [];
    q:string = '';
    category:string = '';
    minPrice:number|null = null;
    page:number = 1;
    pageSize:number = 8;

    constructor(private http:HttpClient){}

    ngOnInit() {
        this.loadProducts();
    }

    loadProducts() {
        this.http.get<any[]>('http://localhost:8080/api/products')
        .subscribe(data => {
            this.products = data;
            this.applyFilters();
        });
    }

    search() {
        this.http.get<any[]>('http://localhost:8080/api/products/search?q=' + this.q)
        .subscribe(data => {
            this.products = data;
            this.applyFilters();
        });
    }

    applyFilters() {
        this.filtered = this.products.filter(p => {
            const cat = !this.category || p.category === this.category;
            const price = this.minPrice == null || p.price >= this.minPrice;
            return cat && price;
        });
        this.page = 1;
    }

    paged() {
        const start = (this.page - 1) * this.pageSize;
        return this.filtered.slice(start, start + this.pageSize);
    }

    next() {
        if((this.page*this.pageSize) < this.filtered.length) {
            this.page++;
        }
    }

    prev() {
        if(this.page > 1) {
            this.page--;
        }
    }
}
