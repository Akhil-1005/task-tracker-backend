import { DomainException } from "./DomainException";

export class validationException extends DomainException {
    constructor(message) {
        super(message);
        this.name = this.constructor.name;
    }
}