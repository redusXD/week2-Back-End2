interface Employee{
    id: number;
    name: string;
    role: string;
}

const employees: Employee[] = [
    {id: 1, name: "Alice", role: "Developer"},
    {id: 2, name: "Bob", role: "Designer"},
    {id: 3, name: "Charlie", role: "Product Manager"}
];

const employeeintroductions: string[] = employees.map((emp: Employee): string => {
    return `Hello, my name is ${emp.name} and I am a ${emp.role}.`;
});

console.log(employeeintroductions);
console.log(employees[0].id);
console.log(employees[1].id);
console.log(employees[2].id);
