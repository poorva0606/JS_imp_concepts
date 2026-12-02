//classes are the blueprint of an object
//objects are the instance of the class

//four important pillars of OOPS
//encapsulation: Encapsulation means wrapping data (properties) and methods together in a single unit (class).
//abstraction : Abstraction means hiding internal implementation details and showing only the necessary functionality to the user.
//inheritance: Inheritance allows one class to acquire properties and methods from another class.
//polymorphism: Polymorphism means one thing having many forms.

//constructor is a special method that is used to invoke the object automatically when the object is created

class students{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }

    study(){
        console.log(`${this.name} is studying`);
    }
}

student1 = new students("Poorva" , 20);
console.log(student1.name);
console.log(student1.age);
student1.study();



//polymorphism
class Animal {
    sound() {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Dog barks");
    }
}

class Cat extends Animal {
    sound() {
        console.log("Cat meows");
    }
}

const dog = new Dog();
const cat = new Cat();

dog.sound();
cat.sound();


//constructor and super keyword: super keyword is used to call the constructor of the parent class
class person{
    constructor(name){
        this.name = name;
    }
}

class employee extends person{
    constructor(name , salary){
        super(name);
        this.salary = salary;
    }
}

const emp1 = new employee("Poorva" , 50000);
console.log(emp1.name);
console.log(emp1.salary);


//prototypes and prototypal inheritance
//A prototype is an object from which another object can inherit properties and methods.
//In simple words, JavaScript objects can borrow properties and methods from other objects through prototypes.

//Prototype inheritance is a mechanism in JavaScript through which one object can access the properties and methods of another object using its prototype.
const person1={
    greet(){
        console.log("Hello!");
    }
}

const student={
    name: "Poorva"
}

Object.setPrototypeOf(student, person1);
student.greet();
console.log(student.name);


//__proto__ is a property through which we can access or set an object's prototype.
const parent = {
    city: "Ambala"
};

const child = {
    name: "Poorva"
};

child.__proto__ = parent;

console.log(child.name);
console.log(child.city);