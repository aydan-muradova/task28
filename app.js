let arr = [1, 2, 3, 4, 5, 7, 9];

let totality = arr.filter(num => num % 2 !== 0).reduce((sum, num) => sum + num,);

console.log(totality);



// ikinci

let a = ["js", "front", "array", "html", "css"];


let name = a.map(s => 
  s.split("").reduce((b, c) => c + b, "")
);

console.log(name);