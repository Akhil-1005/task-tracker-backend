import { DomainException } from "./DomainException.js";

 
 export class NotFoundException extends DomainException {
    constructor(message) {
        super(message);
        this.name = this.constructor.name;
    }
 }