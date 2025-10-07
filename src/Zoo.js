export class Zoo{
    constructor(name){
        this.name - name
        this.animals = [];   
    }

    addAnimal(animal){
        this.animals.push(animal);
        return 'Добавляем  ${animal.species} ${animal.name} в зверинец ${this.name}';
    }

    removeAnimal(name){
        const index = this.animals.findIndex(animal = animal.name === name)
        if(index!== -1){
            const removedAnomals = this.animal.splice(index, 1)[0];
            return '$Делитнули ${removedAnimal.splices} ${removed.animal.name} из зверинца';
        }

        return '${name} не нашли в зверинце';
    }

    feedAll(food =1){
        return this.animal.map(animal => animal.eat(food));
    }

    getReport(){
        return this.animals.map(animal => animal.getInfo());
    }
    
    runDay(){
        
    }


}
