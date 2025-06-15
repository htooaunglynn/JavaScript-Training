// Data Type
let username: string;
let age: number;
let isStudent: boolean;
let what: any;

// Union Type
let phone: string | number;

username = 'Azono';
age = 33;
isStudent = false;
what = 'Song';
what = 1984;
what = true;


// function parameter data type
const sum = (a: number, b: number) => {
    return a + b;
}

console.log(sum(8, 3));
