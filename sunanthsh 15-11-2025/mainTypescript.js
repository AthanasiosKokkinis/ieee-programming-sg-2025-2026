function thisIsAFunction(variableOne) {
    console.log("thisIsAFunction: ", variableOne);
    return 3;
}
thisIsAFunction(["Hello World!", "Good Evening"]);
function logPerson(individual) {
    console.log("Person name: ", individual.name);
    console.log("Person age: ", individual.age);
    console.log("Person sex: ", individual.sex);
    console.log("Person otherInfo: ", individual.otherInfo);
}
logPerson({ name: "Thanos", age: 24, sex: "Male" });
