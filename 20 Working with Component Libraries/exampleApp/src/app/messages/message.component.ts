import { Component } from "@angular/core";
import { Message } from "./message.model";
import { MessageService } from "./message.service";
import { NavigationCancel, NavigationEnd, Router } from "@angular/router";

@Component({
    selector: "paMessages",
    templateUrl: "message.component.html"
})
export class MessageComponent {
    lastMessage?: Message;

    constructor(messageService: MessageService, router: Router) {
        messageService.messages.subscribe(message => this.lastMessage = message);

        router.events.subscribe(event => {
            if (event instanceof NavigationEnd || event instanceof NavigationCancel) {
                this.lastMessage = undefined;
            }
        })
    }
}
