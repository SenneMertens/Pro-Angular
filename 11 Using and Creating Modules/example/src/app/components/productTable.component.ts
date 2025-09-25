import { Component, Input, QueryList, ViewChildren } from "@angular/core";
import { Model } from "../model/repository.model";
 import { Product } from "../model/product.model";
 import { DiscountService } from "../common/discount.service";
 import { LogService } from "../common/log.service";
@Component({
    selector: "paProductTable",
    templateUrl: "productTable.component.html",
    providers: [LogService]
})
export class ProductTableComponent {
    taxRate: number = 0;
    categoryFilter: string | undefined;
    itemCount: number = 3;
    dateObject: Date = new Date(2020, 1, 20);
    dateString: string = "2020-02-20T00:00:00.000Z";
    dateNumber: number = 1582156800000;
    // numbers: Subject<number> = new Subject<number>();
    // discounter: DiscountService = new DiscountService();

    constructor(private dataModel: Model) { }

    // @Input("model")
    // dataModel: Model | undefined;

    getProduct(key: number): Product | undefined {
        return this.dataModel?.getProduct(key);
    }

    getProducts(): Product[] | undefined {
        return this.dataModel?.getProducts();
    }

    deleteProduct(key: number) {
        this.dataModel?.deleteProduct(key);
    }
 }
