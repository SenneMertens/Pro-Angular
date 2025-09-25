import { Component, Input, QueryList, ViewChildren } from "@angular/core";
import { Model } from "./repository.model";
import { Product } from "./product.model";
import { Subject } from "rxjs";

@Component({
    selector: "paProductTable",
    templateUrl: "productTable.component.html"
})
export class ProductTableComponent {
    taxRate: number = 0;
    categoryFilter: string | undefined;
    itemCount: number = 3;
    dateObject: Date = new Date(2020, 1, 20);
    dateString: string = "2020-02-20T00:00:00.000Z";
    dateNumber: number = 1582156800000;
    numbers: Subject<number> = new Subject<number>();

    @Input("model")
    dataModel: Model | undefined;

    getProduct(key: number): Product | undefined {
        return this.dataModel?.getProduct(key);
    }

    getProducts(): Product[] | undefined {
        return this.dataModel?.getProducts();
    }

    deleteProduct(key: number) {
        this.dataModel?.deleteProduct(key);
    }

    selectMap = {
        "Watersports": "stay dry",
        "Soccer" : "score goals",
        "Other" : "have fun"
    }

    numberMap = {
        "=1": "one product",
        "=2": "two products",
        "other": "# products"
    }

    ngOnInit() {
        let counter = 100;

        setInterval(() => {
            this.numbers.next(counter += 10)
        }, 1000);
    }
 }
