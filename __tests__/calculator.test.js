import { add, divide } from "../src/calculator.js";

// add tests
describe('add', () => {
    it('adds two positive numbers', () => {
        expect(add(2,3)).toBe(5);
    });

    it('adds negative numbers', () => {
        expect(add(-2,-3)).toBe(-5);
    });

    it('throws when inputs are not numbers', () => {
        expect(() => add('2', 3)).toThrow('add expects two numbers');
    });
});

//Divide tests

describe('divide', () => {

    //positive tests
    it('divides two positive numbers', () => {
        expect(divide(6,3)).toBe(2);
    });

    it('divides a negative number', () => {
        expect(divide(-10,2)).toBe(-5);
    });

    //negative tests
    it('throws when inputs are not numbers', () => {
        expect(() => divide('9', 3)).toThrow('Both arguments must be numbers');
    });

    it('throws when input has a NaN', () => {
        expect(() => divide(9, NaN)).toThrow('Arguments cannot be NaN');
    });

    it('throws when inputs try to divide by zero', () => {
        expect(() => divide(9, 0)).toThrow('Division by zero is not allowed');
    });
    it('throws when input has a NaN and something that isnt a number', () => {
        expect(() => divide('9', NaN)).toThrow('Both arguments must be numbers');
    });
});