import { ApplicationRef, Component } from "@angular/core";
import { NgModel, ValidationErrors, NgForm } from "@angular/forms";
import { Model } from "./repository.model";
import { Product } from "./product.model";

@Component({
    selector: "app",
    templateUrl: "template.html"
})
export class ProductComponent {
    model: Model = new Model();
    selectedProduct: string | undefined;
    newProduct: Product = new Product();
    formSubmitted: boolean = false;

    get jsonProduct() {
        return JSON.stringify(this.newProduct);
    }

    getProduct(key: number): Product | undefined {
        return this.model.getProduct(key);
    }

    getProducts(): Product[] {
        console.log("getProducts() invoked.");

        return this.model.getProducts();
    }

    getSelected(product: Product): boolean {
        return product.name == this.selectedProduct;
    }

    handleInputEvent(ev: Event) {
        if (ev.target instanceof HTMLInputElement) {
            this.selectedProduct = ev.target.value;
        }
    }

    addProduct(product: Product) {
        console.log(`New Product: ${this.jsonProduct}.`)
    }

    getMessages(errors: ValidationErrors | null, name: string): string[] {
        let messages: string[] = [];

        for (let errorName in errors) {
            switch (errorName) {
                case "required":
                    messages.push(`You must enter a ${name}.`);
                    break;
                case "minlength":
                    messages.push(`A ${name} must be at least ${errors['minlength'].requiredLength} characters.`);
                    break;
                case "pattern":
                    messages.push(`The ${name} contains illegal characters.`);
                    break;
            }
        }

        return messages;
    }

    getValidationMessages(state: NgModel, thingName?: string) {
        let thing: string = state.path?.[0] ?? thingName;

        return this.getMessages(state.errors, thing);
    }

    submitForm(form: NgForm) {
        this.formSubmitted = true;

        if (form.valid) {
            this.addProduct(this.newProduct);
            this.newProduct = new Product();
            form.resetForm();
            this.formSubmitted = false;
        }
    }

    getFormValidationMessages(form: NgForm): string[] {
        let messages: string[] = [];

        Object.keys(form.controls).forEach(k => {
            this.getMessages(form.controls[k].errors, k)
                .forEach(m => messages.push(m));
        });

        return messages;
    }
}
