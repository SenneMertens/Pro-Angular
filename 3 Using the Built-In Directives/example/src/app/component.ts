import { ApplicationRef, Component } from "@angular/core";
import { Model } from "./repository.model";
import { Product } from "./product.model";

@Component({
    selector: "app",
    templateUrl: "template.html"
})
export class ProductComponent {
    model: Model = new Model();
    targetName: string = "Kayak";
    counter: number = 1;

    get nextProduct(): Product | undefined {
        return this.model.getProducts().shift();
    }

    constructor(ref: ApplicationRef) {
        (<any>window).appRef = ref;
        (<any>window).model = this.model;
    }
    
    getProduct(key: number): Product | undefined {
        return this.model.getProduct(key);
    }

    getProducts(): Product[] {
        console.log("getProducts() invoked.");

        return this.model.getProducts();
    }

    getProductCount(): number {
        return this.getProducts().length;
    }

    getProductByPosition(position: number): Product {
        return this.model.getProducts()[position];
    }

    getKey(index: number, product: Product) {
        return product.id;
    }

    getProductPrice(index: number): number {
        return Math.floor(this.getProduct(1)?.price ?? 0);
    }
}
