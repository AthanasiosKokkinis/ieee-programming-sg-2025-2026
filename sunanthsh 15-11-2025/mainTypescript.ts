function thisIsAFunction(variableOne: string | string[] | number | number[]): number{
    console.log("thisIsAFunction: ", variableOne);
    return 3;
}

thisIsAFunction(["Hello World!","Good Evening"]);

interface Person {
    name: string,
    age: number,
    sex: Sex,
    otherInfo?: any
}

type Sex = "Male" | "Female";

function logPerson(individual: Person): void{
    console.log("Person name: ", individual.name);
    console.log("Person age: ", individual.age);
    console.log("Person sex: ", individual.sex);
    console.log("Person otherInfo: ", individual.otherInfo);
}

logPerson({name: "Thanos", age:24, sex:"Male"});

