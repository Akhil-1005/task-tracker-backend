
import { DomainException } from "./DomainException.js";

export class ConflictException extends DomainException{
    constructor(message){
        super (message,409);
        this.name=message;
    }
}