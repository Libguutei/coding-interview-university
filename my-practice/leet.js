/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findErrorNums = function(nums) {
    let seen = []
    let duplicated = []
    for (let i = 0 ; i<nums.length ; i++)
    {
        if (seen.includes(nums[i])){
            duplicated.push(nums[i])
        }
        else{seen.push(nums[i])}
    }
    
    for ( let i = 1 ; i<=nums.length ; i++){
        if(!seen.includes(i))
        {
            duplicated.push(i);

        }
    }
    return duplicated
    
};
    You have a set of integers s, which originally contains all the numbers from 1 to n. Unfortunately, due to some error, one of the numbers in s got duplicated to another number in the set, which results in repetition of one number and loss of another number.

    You are given an integer array nums representing the data status of this set after the error.

    Find the number that occurs twice and the number that is missing and return them in the form of an array.

    
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var smallerNumbersThanCurrent = function(nums) {
let result = []
    for (let i = 0 ; i <nums.length ; i++)
    {
        let count = 0
        for (let j = 0 ; j<nums.length;j++)
        {
            if( j !==i&& nums[j]<nums[i]){count++}
            
        }
        result.push(count);
    }
    return result
};
Given the array nums, for each nums[i] find out how many numbers in the array are smaller than it. That is, for each nums[i] you have to count the number of valid j's such that j != i and nums[j] < nums[i].

Return the answer in an array.


Given an array nums of n integers where nums[i] is in the range [1, n], return an array of all the integers in the range [1, n] that do not appear in nums.

 /**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDisappearedNumbers = function(nums) {
    let missing = []
    let mySet = new Set(nums)
    for ( let i = 1 ; i<= nums.length ;i++){
        if( !mySet.has(i))
        {
            missing.push(i);

        }
    

    }
        return missing
    
};
/**
 * @param {number[]} target
 * @param {number} n
 * @return {string[]}
 */
var buildArray = function(target, n) {
    let output = []
    let expectedSet = new Set(target);
    for (let i = 1 ; i<= target[target.length-1] ; i++){
        output.push("Push");
          if(!expectedSet.has(i)){
        output.push("Pop")
    }
    }
  
    return output
};

Q1. Build an Array With Stack Operations
Medium
Topics
premium lock icon
Companies
Hint
You are given an integer array target and an integer n.

You have an empty stack with the two following operations:

"Push": pushes an integer to the top of the stack.
"Pop": removes the integer on the top of the stack.
You also have a stream of the integers in the range [1, n].

Use the two stack operations to make the numbers in the stack (from the bottom to the top) equal to target. You should follow the following rules:

If the stream of the integers is not empty, pick the next integer from the stream and push it to the top of the stack.
If the stack is not empty, pop the integer at the top of the stack.
If, at any moment, the elements in the stack (from the bottom to the top) are equal to target, do not read new integers from the stream and do not do more operations on the stack.
Return the stack operations needed to build target following the mentioned rules. If there are multiple valid answers, return any of them.

       /**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function(tokens) {
    let stack = []
    const operators = ['-' ,'+','*','/']
    for ( let i = 0 ; i<tokens.length ; i++)
    {
        let token = tokens[i]

if(operators.includes(token)){
    
     let b = stack.pop()
     let a = stack.pop()
     if(token === '+') stack.push(a+b);
     if (token ==='-')stack.push(a-b);
     if (token === '*')stack.push(a*b);
     if(token === '/')stack.push(Math.trunc(a/b))
}else{
    stack.push(Number(token))
}
    }
    return stack.pop();
};   

Topics
premium lock icon
Companies
You are given an array of strings tokens that represents an arithmetic expression in a Reverse Polish Notation.

Evaluate the expression. Return an integer that represents the value of the expression.

Note that:

The valid operators are '+', '-', '*', and '/'.
Each operand may be an integer or another expression.
The division between two integers always truncates toward zero.
There will not be any division by zero.
The input represents a valid arithmetic expression in a reverse polish notation.
The answer and all the intermediate calculations can be represented in a 32-bit integer.
 

Example 1:

Input:
const tokens = ["2", "1", "+", "3", "*"];

Output: 9
Explanation: ((2 + 1) * 3) = 9
Example 2:

Input:
const tokens = ["4", "13", "5", "/", "+"];

Output: 6
Explanation: (4 + (13 / 5)) = 6
Example 3:

Input:
const tokens = ["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"];

Output: 22
Explanation: ((10 * (6 / ((9 + 3) * -11))) + 17) + 5
= ((10 * (6 / (12 * -11))) + 17) + 5
= ((10 * (6 / -132)) + 17) + 5
= ((10 * 0) + 17) + 5
= (0 + 17) + 5
= 17 + 5
= 22
 

Constraints:

1 <= tokens.length <= 104
tokens[i] is either an operator: "+", "-", "*", or "/", or an integer in the range [-200, 200].