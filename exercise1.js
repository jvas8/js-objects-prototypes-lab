function calculateArea(length, width) {
    return length * width;
}

const calculatePerimeter = function(length, width){
    return 2 * length + 2 * width
}

console.log(calculateArea(5, 10)); //Expected:50
console.log(calculateArea(20, 2)); //Expected: 40
console.log(calculateArea(8, 8)); //Expected 64

console.log(calculatePerimeter(5, 10)); // Expected: 30
console.log(calculatePerimeter(7, 3)); // Expected: 20
console.log(calculatePerimeter(4, 4)); // Expected: 16