# Iterator + Generator Student Search System

This project demonstrates how JavaScript Iterators and Generators work using a Student Search System where users can navigate students step-by-step.

## Learning Goals

- Understand Iterators in JavaScript
- Learn Generator functions (`function*`)
- Use `yield` keyword
- Control data flow using `.next()`
- Improve DOM handling

## Iterators

An iterator is a mechanism that allows you to access data one item at a time instead of all at once.

It uses `.next()` method to move forward in data.

## Generators

Generators are special functions that can pause and resume execution using `yield`.

They are created using `function*`.

## Yield Keyword

`yield` pauses the function and returns a value.

Next time `.next()` is called, execution continues from where it stopped.

## How It Works

1. User searches student by ID
2. System finds student using `.find()`
3. Generator is initialized with student list
4. User clicks "Next"
5. Generator returns one student at a time using `yield`
6. When data ends, it shows "No More Students"

## Key Concepts

- Generator Functions (`function*`)
- Iterator `.next()`
- Yield keyword
- Array `.find()`
- DOM Manipulation

## Why Generators are Useful

Generators help in:

- Lazy loading data
- Step-by-step execution
- Memory efficiency
- Better control over data flow

## What I Learned

- How JavaScript controls execution flow
- Difference between normal loops and generators
- How `.next()` works internally
- Real-world use of lazy iteration

## Final Result

A Student Search System that demonstrates how JavaScript can control data flow step-by-step using Generators.
