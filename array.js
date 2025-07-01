/**
 * Spread operator and Rest operator are used to combine arrays and extract remaining elements.
 * The spread operator allows you to expand an array into individual elements,
 * while the rest operator collects remaining elements into a new array.
 * * In this example, we combine two arrays (frontend and backend) into a fullStack array.
 * * The spread operator is used to combine the arrays.
 * * The rest operator is used to collect the remaining elements into a new array.
 * * Additionally, destructuring assignment is used to extract specific elements from the combined array.
 * * The spread operator is denoted by three dots (...) before the array name.
 * * The rest operator is denoted by three dots (...) before the variable name in destructuring
 *  assignment.
 * Destructuring assignment is used to extract specific elements from an array.
 */

const frontend = [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Vue',
    'Angular']
const backend = [
    'Node.js',
    'Express',
    'Django',
    'Flask',
    'Ruby on Rails']
const fullStack = [...frontend, ...backend]
const [html, css, js, ...rest] = fullStack
console.log(html, css, js)
console.log(rest)
