import { Animal } from "./Animal.js" ;

export class Monkey extends Animal{
    constructor(name, age){
        super(name, age);
    }

    makeSound(){
        return '${this.name} орет: у-а-а-а-а ';
    }

    climb(){
        return '${this.name} падает с дервьев'
    }

    eat (food = 1){
        return super.eat(food);
    }
}