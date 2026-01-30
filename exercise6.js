const person = {
    species: 'Human',
    breathe() {
        return 'Breathing...';
    }
};

const employee = Object.create(person);
employee.company = 'Tech Corp';
employee.position = 'Developer';

const manager = Object.create(employee);
manager.department = 'Engineering';
manager.team = [];

manager.addTeamMember = function(name) {
    this.team.push(name);
};


console.log(manager.department);
console.log(manager.team);       

console.log(manager.company);    
console.log(manager.position);   

console.log(manager.species);    
console.log(manager.breathe()); 

manager.addTeamMember('Jeimy');
manager.addTeamMember('Tom');
console.log(manager.team);     

console.log(Object.hasOwn(manager, 'department')); 
console.log(Object.hasOwn(manager, 'company'));    
console.log(Object.hasOwn(manager, 'species'));    
