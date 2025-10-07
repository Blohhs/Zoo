import { Animal } from "./Animal.js" ;

export class Penguin extends Animal{
    constructor(name, age){
        super(name, age);
    }

    makeSound(){
        return '${this.name} издаёт непоняитные звуки: кр-кр-кр-кр-кр ';
    }

    swim(){
        return '${this.name} топится в воде';
    }

    eat (food = 1){
        return super.eat(food);
    }
}