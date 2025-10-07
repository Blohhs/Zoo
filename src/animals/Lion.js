import { Animal } from "./Animal.js" ;

export class Lion extends Animal{
    constructor(name, age){
        super(name, age);
    }

    makeSound(){
        return '${this.name} рычит: ръръ';
    }

    eat (food = 1){
        return super.eat(food);
    }
}