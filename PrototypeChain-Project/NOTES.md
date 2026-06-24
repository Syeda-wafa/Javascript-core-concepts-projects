# Student Search System (Prototype Chain Project)

This project demonstrates JavaScript Prototype Chain using a simple student search system. Users can search students by ID and view their details using constructor functions and prototype methods.

## Learning Goals

- Constructor Functions
- JavaScript Prototype
- Prototype Chain concept
- Object inheritance
- DOM manipulation
- ES6 methods like find()

## Constructor Function

A constructor function is used to create multiple objects with same structure.

It acts like a blueprint for students.

## Prototype

Prototype allows sharing methods between all objects instead of creating them again and again.

## Prototype Chain

When a method is called, JavaScript searches:

Object → Prototype → Object Prototype → null

## How It Works

1. User enters student ID
2. System searches student using .find()
3. If found, student details are shown
4. greet() and study() methods are called from prototype
5. UI switches from search screen to details screen

## Features Used

- Constructor Function
- Prototype Methods
- Array.find()
- Template Literals
- DOM Manipulation
- classList (show/hide UI)

## Prototype Testing

- hasOwnProperty() → checks direct object property
- "in" operator → checks prototype chain

Example:
student.hasOwnProperty("greet") // false
"greet" in student // true

## Final Output

A working Student Search System that demonstrates prototype-based inheritance and real-time DOM interaction.
