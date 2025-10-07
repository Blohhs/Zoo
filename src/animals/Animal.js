export class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
    this.foodEaten = 0;
    this.species = this.constructor.name;
  }
 
  eat = (food = 1) =>{
    this.foodEaten += food;
    return '${this.name} съел ${food} корма. Всего съел: ${this.foodEaten}'
  }

  makeSound(){
    throw new Error('override me');
  }

  getInfo(){
    return{
        name: this.name,
        age: this.age,
        eat: this.foodEaten,
        species: this.species
    };
  }
toString(){
    return '${this.species} ${this.name} (${this.age} лет) съедено: ${this.foodEaten}';
} 
}
