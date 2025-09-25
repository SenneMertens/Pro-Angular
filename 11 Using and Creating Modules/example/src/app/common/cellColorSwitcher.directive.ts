import { Directive, Input, SimpleChanges, ContentChild, ContentChildren, QueryList } from "@angular/core";
import { PaCellColor } from "./cellColor.directive";

@Directive({
    selector: "table"
})
export class PaCellColorSwitcher {
    @Input("paCellDarkColor")
    modelProperty: Boolean | undefined;

    // @ContentChild(PaCellColor)
    // contentChild: PaCellColor | undefined;

    // ngOnChanges(changes: SimpleChanges) {
    //     if (this.contentChild != null) {
    //         this.contentChild.setColor(changes["modelProperty"].currentValue);
    //     }
    // }

    @ContentChildren(PaCellColor, { descendants: true })
    contentChildren: QueryList<PaCellColor> | undefined;

    ngOnChanges(changes: SimpleChanges) {
        this.updateContentChildren(changes["modelProperty"].currentValue);
    }

    ngAfterContentInit() {
        if (this.modelProperty != undefined) {
            this.contentChildren?.changes.subscribe(() => {
                this.updateContentChildren(this.modelProperty as Boolean);
            });
        }
    }

    private updateContentChildren(dark: Boolean) {
        if (this.contentChildren != null && dark != undefined) {
            this.contentChildren.forEach((child, index) => {
                child.setColor(index % 2 ? dark : !dark);
            });
        }
    }
}
