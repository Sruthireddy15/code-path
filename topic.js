/* =========================================================
   CODEPATH — TOPIC.JS
   Python | C | Java | JavaScript
   ========================================================= */

"use strict";


/* =========================================================
   1. READ URL PARAMETERS
   ========================================================= */

const params = new URLSearchParams(window.location.search);

const language = (
    params.get("language") || "python"
).toLowerCase();

const topicId =
    params.get("topic") || "beginner-1";


/* =========================================================
   2. LANGUAGE NAMES
   ========================================================= */

const languageNames = {
    python: "Python",
    c: "C",
    java: "Java",
    javascript: "JavaScript"
};


/* =========================================================
   3. LESSON DATA
   ========================================================= */

const lessons = {

    /* =====================================================
       PYTHON
       ===================================================== */

    python: {

        "beginner-1": {
            title: "Programming Basics",
            level: "Beginner",
            description:
                "Learn what programming is and how computers follow instructions.",

            explanation: `
                <p>
                    Programming is the process of giving instructions
                    to a computer so that it can perform a task.
                </p>

                <p>
                    A programming language gives us a way to write
                    those instructions.
                </p>

                <div class="info-box">
                    <strong>Beginner Tip</strong>
                    <p>
                        Focus on understanding the idea first.
                        You will improve by practicing.
                    </p>
                </div>
            `,

            code: `print("Hello, World!")`,

            output: `Hello, World!`,

            question:
                "Which function displays information on the screen in Python?",

            options: [
                "input()",
                "print()",
                "display()",
                "show()"
            ],

            answer: 1,

            challenge:
                "Write a Python program that prints your name.",

            hint:
                "Use the print() function.",

            solution: `print("Your Name")`
        },


        "beginner-2": {
            title: "Variables & Data Types",
            level: "Beginner",
            description:
                "Learn how Python stores different types of information.",

            explanation: `
                <p>
                    A variable is a name used to store a value.
                </p>

                <p>
                    Python supports strings, integers, floats,
                    booleans and other data types.
                </p>
            `,

            code: `name = "Alex"
age = 15

print(name)
print(age)`,

            output: `Alex
15`,

            question:
                "What type of data is 25 in Python?",

            options: [
                "String",
                "Integer",
                "Boolean",
                "Float"
            ],

            answer: 1,

            challenge:
                "Create variables for your name and age and print them.",

            hint:
                "Use two variables and print().",

            solution: `name = "Alex"
age = 15

print(name)
print(age)`
        },


        "beginner-3": {
            title: "Input & Output",
            level: "Beginner",
            description:
                "Learn how programs receive information and display results.",

            explanation: `
                <p>
                    The input() function receives information from
                    the user.
                </p>

                <p>
                    The print() function displays information.
                </p>
            `,

            code: `name = input("Enter your name: ")

print("Hello", name)`,

            output: `Enter your name: Alex
Hello Alex`,

            question:
                "Which function receives input from the user?",

            options: [
                "print()",
                "input()",
                "read()",
                "get()"
            ],

            answer: 1,

            challenge:
                "Ask the user for their name and display a greeting.",

            hint:
                "Store input() inside a variable.",

            solution: `name = input("Enter your name: ")

print("Hello", name)`
        },


        "beginner-4": {
            title: "Operators",
            level: "Beginner",
            description:
                "Learn how to perform calculations and comparisons.",

            explanation: `
                <p>
                    Operators allow us to perform calculations
                    and comparisons.
                </p>

                <p>
                    Arithmetic operators include +, -, *, / and %.
                </p>
            `,

            code: `a = 10
b = 3

print(a + b)
print(a * b)
print(a % b)`,

            output: `13
30
1`,

            question:
                "What is the result of 10 + 5?",

            options: [
                "15",
                "5",
                "50",
                "105"
            ],

            answer: 0,

            challenge:
                "Create two numbers and print their sum and product.",

            hint:
                "Use + and *.",

            solution: `a = 10
b = 5

print(a + b)
print(a * b)`
        },


        "beginner-5": {
            title: "Conditions",
            level: "Beginner",
            description:
                "Learn how programs make decisions using conditions.",

            explanation: `
                <p>
                    Conditions allow a program to make decisions.
                </p>

                <p>
                    Python uses if, elif and else.
                </p>
            `,

            code: `age = 18

if age >= 18:
    print("Adult")
else:
    print("Not an adult")`,

            output: `Adult`,

            question:
                "Which keyword starts a condition in Python?",

            options: [
                "if",
                "check",
                "when",
                "condition"
            ],

            answer: 0,

            challenge:
                "Check whether a number is positive or negative.",

            hint:
                "Compare the number with zero.",

            solution: `number = 10

if number >= 0:
    print("Positive")
else:
    print("Negative")`
        },


        "beginner-6": {
            title: "Loops",
            level: "Beginner",
            description:
                "Learn how to repeat instructions using loops.",

            explanation: `
                <p>
                    A loop allows a block of code to execute repeatedly.
                </p>

                <p>
                    Python provides for and while loops.
                </p>
            `,

            code: `for i in range(1, 6):
    print(i)`,

            output: `1
2
3
4
5`,

            question:
                "What is the main purpose of a loop?",

            options: [
                "Repeat instructions",
                "Delete variables",
                "Create hardware",
                "Close Python"
            ],

            answer: 0,

            challenge:
                "Print the numbers from 1 to 10 using a loop.",

            hint:
                "Use for and range().",

            solution: `for i in range(1, 11):
    print(i)`
        },


        "beginner-7": {
            title: "Functions",
            level: "Beginner",
            description:
                "Learn how to create reusable blocks of code.",

            explanation: `
                <p>
                    A function is a reusable block of code that
                    performs a particular task.
                </p>

                <p>
                    Python functions are created using def.
                </p>
            `,

            code: `def greet():
    print("Hello!")

greet()`,

            output: `Hello!`,

            question:
                "Which keyword creates a function in Python?",

            options: [
                "function",
                "def",
                "func",
                "create"
            ],

            answer: 1,

            challenge:
                "Create a function that prints your favourite language.",

            hint:
                "Use def followed by the function name.",

            solution: `def favourite_language():
    print("Python")

favourite_language()`
        },


        "intermediate-1": {
            title: "Lists",
            level: "Intermediate",
            description:
                "Learn how to store multiple values using Python lists.",

            explanation: `
                <p>
                    A list is a collection that can store multiple values.
                </p>

                <p>
                    Lists are ordered and can contain different types
                    of values.
                </p>
            `,

            code: `numbers = [10, 20, 30]

print(numbers[0])
print(numbers[2])`,

            output: `10
30`,

            question:
                "What index does the first element of a Python list use?",

            options: [
                "0",
                "1",
                "-1",
                "10"
            ],

            answer: 0,

            challenge:
                "Create a list containing five numbers and print them.",

            hint:
                "Use square brackets [].",

            solution: `numbers = [1, 2, 3, 4, 5]

for number in numbers:
    print(number)`
        },


        "intermediate-2": {
            title: "Dictionaries",
            level: "Intermediate",
            description:
                "Learn how to store data using key-value pairs.",

            explanation: `
                <p>
                    A dictionary stores information using key-value pairs.
                </p>

                <p>
                    Each key is used to access its corresponding value.
                </p>
            `,

            code: `student = {
    "name": "Alex",
    "age": 18
}

print(student["name"])`,

            output: `Alex`,

            question:
                "What does a Python dictionary store?",

            options: [
                "Only numbers",
                "Key-value pairs",
                "Only strings",
                "Only functions"
            ],

            answer: 1,

            challenge:
                "Create a dictionary containing a student's name and age.",

            hint:
                "Use { } with keys and values.",

            solution: `student = {
    "name": "Alex",
    "age": 18
}

print(student)`
        },


        "advanced-1": {
            title: "Object-Oriented Programming",
            level: "Advanced",
            description:
                "Learn the basic concepts of classes and objects in Python.",

            explanation: `
                <p>
                    Object-oriented programming organizes programs
                    around objects and classes.
                </p>

                <p>
                    A class can define attributes and methods that
                    objects can use.
                </p>
            `,

            code: `class Student:

    def __init__(self, name):
        self.name = name

student = Student("Alex")

print(student.name)`,

            output: `Alex`,

            question:
                "Which keyword is used to create a class in Python?",

            options: [
                "object",
                "class",
                "struct",
                "type"
            ],

            answer: 1,

            challenge:
                "Create a simple Student class with a name attribute.",

            hint:
                "Use the class keyword.",

            solution: `class Student:

    def __init__(self, name):
        self.name = name

student = Student("Alex")

print(student.name)`
        }

    },


    /* =====================================================
       C
       ===================================================== */

    c: {

        "beginner-1": {
            title: "Structure of a C Program",
            level: "Beginner",
            description:
                "Understand the basic structure of a C program.",

            explanation: `
                <p>
                    A C program is made up of functions and statements.
                </p>

                <p>
                    The <strong>main()</strong> function is the normal
                    starting point of a C program.
                </p>
            `,

            code: `#include <stdio.h>

int main(void)
{
    printf("Hello, World!\\n");

    return 0;
}`,

            output: `Hello, World!`,

            question:
                "Which function is the normal starting point of a C program?",

            options: [
                "start()",
                "main()",
                "begin()",
                "run()"
            ],

            answer: 1,

            challenge:
                "Write a C program that prints your name.",

            hint:
                "Use printf() inside main().",

            solution: `#include <stdio.h>

int main(void)
{
    printf("Your Name\\n");

    return 0;
}`
        },


        "beginner-2": {
            title: "Variables & Data Types",
            level: "Beginner",
            description:
                "Learn how C stores different types of values.",

            explanation: `
                <p>
                    A variable is a named storage location.
                </p>

                <p>
                    C requires variables to have a declared data type.
                </p>
            `,

            code: `int age = 18;
float price = 25.5f;
char grade = 'A';

printf("%d\\n", age);
printf("%.1f\\n", price);
printf("%c\\n", grade);`,

            output: `18
25.5
A`,

            question:
                "Which data type is commonly used for whole numbers?",

            options: [
                "float",
                "char",
                "int",
                "double"
            ],

            answer: 2,

            challenge:
                "Create an integer variable and print its value.",

            hint:
                "Use int and printf() with %d.",

            solution: `int age = 15;

printf("%d\\n", age);`
        },


        "beginner-3": {
            title: "Input & Output",
            level: "Beginner",
            description:
                "Learn how a C program receives and displays information.",

            explanation: `
                <p>
                    printf() is commonly used to display output.
                </p>

                <p>
                    scanf() can be used to receive formatted input.
                </p>
            `,

            code: `int age;

printf("Enter your age: ");

scanf("%d", &age);

printf("Your age is %d\\n", age);`,

            output: `Enter your age: 15
Your age is 15`,

            question:
                "Which function is commonly used for formatted input in C?",

            options: [
                "printf()",
                "scanf()",
                "input()",
                "read()"
            ],

            answer: 1,

            challenge:
                "Ask the user for a number and print it.",

            hint:
                "Use scanf() with an integer variable.",

            solution: `int number;

printf("Enter a number: ");

scanf("%d", &number);

printf("%d\\n", number);`
        },


        "beginner-4": {
            title: "Operators",
            level: "Beginner",
            description:
                "Learn arithmetic and comparison operators in C.",

            explanation: `
                <p>
                    Operators allow programs to perform calculations
                    and comparisons.
                </p>
            `,

            code: `int a = 10;
int b = 3;

printf("%d\\n", a + b);
printf("%d\\n", a - b);
printf("%d\\n", a * b);
printf("%d\\n", a % b);`,

            output: `13
7
30
1`,

            question:
                "What does the % operator calculate for integers?",

            options: [
                "Division result",
                "Remainder",
                "Power",
                "Percentage"
            ],

            answer: 1,

            challenge:
                "Create two integers and print their sum and remainder.",

            hint:
                "Use + and %.",

            solution: `int a = 10;
int b = 3;

printf("%d\\n", a + b);
printf("%d\\n", a % b);`
        },


        "beginner-5": {
            title: "Conditional Statements",
            level: "Beginner",
            description:
                "Learn how C programs make decisions.",

            explanation: `
                <p>
                    C uses if, else if and else for decision making.
                </p>
            `,

            code: `int age = 18;

if (age >= 18)
{
    printf("Adult\\n");
}
else
{
    printf("Not an adult\\n");
}`,

            output: `Adult`,

            question:
                "Which keyword starts a conditional statement?",

            options: [
                "if",
                "when",
                "check",
                "condition"
            ],

            answer: 0,

            challenge:
                "Check whether a number is positive or negative.",

            hint:
                "Compare the number with zero.",

            solution: `int number = 10;

if (number >= 0)
{
    printf("Positive\\n");
}
else
{
    printf("Negative\\n");
}`
        },


        "beginner-6": {
            title: "Loops",
            level: "Beginner",
            description:
                "Learn how to repeat instructions using loops.",

            explanation: `
                <p>
                    Loops allow a block of code to execute repeatedly.
                </p>
            `,

            code: `for (int i = 1; i <= 5; i++)
{
    printf("%d\\n", i);
}`,

            output: `1
2
3
4
5`,

            question:
                "What is the purpose of a loop?",

            options: [
                "Repeat instructions",
                "Delete variables",
                "Create files",
                "Stop a program"
            ],

            answer: 0,

            challenge:
                "Print the numbers from 1 to 10 using a loop.",

            hint:
                "Use a for loop.",

            solution: `for (int i = 1; i <= 10; i++)
{
    printf("%d\\n", i);
}`
        },


        "beginner-7": {
            title: "Functions",
            level: "Beginner",
            description:
                "Learn how to create reusable functions in C.",

            explanation: `
                <p>
                    A function is a reusable block of code that
                    performs a particular task.
                </p>
            `,

            code: `int add(int a, int b)
{
    return a + b;
}

int result = add(5, 3);

printf("%d\\n", result);`,

            output: `8`,

            question:
                "Which keyword returns a value from a function?",

            options: [
                "give",
                "send",
                "return",
                "output"
            ],

            answer: 2,

            challenge:
                "Create a function that returns the sum of two integers.",

            hint:
                "Use two int parameters and return their sum.",

            solution: `int add(int a, int b)
{
    return a + b;
}`
        },


        "intermediate-1": {
            title: "Arrays",
            level: "Intermediate",
            description:
                "Learn how to store multiple values of the same type.",

            explanation: `
                <p>
                    An array stores multiple values of the same data type.
                </p>

                <p>
                    C array indexing starts at zero.
                </p>
            `,

            code: `int numbers[5] = {
    10, 20, 30, 40, 50
};

printf("%d\\n", numbers[0]);
printf("%d\\n", numbers[4]);`,

            output: `10
50`,

            question:
                "What is the index of the first element of a C array?",

            options: [
                "0",
                "1",
                "-1",
                "5"
            ],

            answer: 0,

            challenge:
                "Create an array containing five integers and print them.",

            hint:
                "Use a for loop.",

            solution: `int numbers[5] = {
    10, 20, 30, 40, 50
};

for (int i = 0; i < 5; i++)
{
    printf("%d\\n", numbers[i]);
}`
        },


        "intermediate-2": {
            title: "Strings",
            level: "Intermediate",
            description:
                "Learn how strings are represented in C.",

            explanation: `
                <p>
                    A C string is a sequence of characters terminated
                    by the null character.
                </p>
            `,

            code: `char name[] = "CodePath";

printf("%s\\n", name);`,

            output: `CodePath`,

            question:
                "Which character marks the end of a C string?",

            options: [
                "\\n",
                "\\0",
                "\\t",
                "EOF"
            ],

            answer: 1,

            challenge:
                "Create a character array containing your name.",

            hint:
                "Use a char array initialized with a string.",

            solution: `char name[] = "Alex";

printf("%s\\n", name);`
        },


        "intermediate-3": {
            title: "Pointers",
            level: "Intermediate",
            description:
                "Understand addresses, pointers and indirection.",

            explanation: `
                <p>
                    A pointer stores a memory address.
                </p>

                <p>
                    The & operator can obtain an address, while *
                    can access the value through a pointer.
                </p>
            `,

            code: `int number = 10;

int *ptr = &number;

printf("%d\\n", *ptr);`,

            output: `10`,

            question:
                "What does a pointer store?",

            options: [
                "Only text",
                "A memory address",
                "A loop",
                "A file"
            ],

            answer: 1,

            challenge:
                "Create an integer and a pointer that stores its address.",

            hint:
                "Use int *ptr = &number.",

            solution: `int number = 10;

int *ptr = &number;

printf("%d\\n", *ptr);`
        },


        "advanced-1": {
            title: "Structures",
            level: "Advanced",
            description:
                "Learn how to group related data using structures.",

            explanation: `
                <p>
                    A structure allows related values to be grouped
                    into a single type.
                </p>
            `,

            code: `struct Student
{
    char name[50];
    int age;
};

struct Student student = {
    "Alex",
    18
};

printf("%s\\n", student.name);
printf("%d\\n", student.age);`,

            output: `Alex
18`,

            question:
                "What can a structure contain?",

            options: [
                "Only integers",
                "Related values of different types",
                "Only strings",
                "Only functions"
            ],

            answer: 1,

            challenge:
                "Create a Student structure with name and age.",

            hint:
                "Use the struct keyword.",

            solution: `struct Student
{
    char name[50];
    int age;
};`
        }

    },


    /* =====================================================
       JAVA
       ===================================================== */

    java: {

        "beginner-1": {
            title: "Java Basics",
            level: "Beginner",
            description:
                "Learn the basic structure of a Java program.",

            explanation: `
                <p>
                    Java programs are organized using classes and methods.
                </p>

                <p>
                    Execution of a standard Java application begins
                    in the main() method.
                </p>
            `,

            code: `class Main
{
    public static void main(String[] args)
    {
        System.out.println("Hello, World!");
    }
}`,

            output: `Hello, World!`,

            question:
                "Where does a standard Java application begin execution?",

            options: [
                "start()",
                "main()",
                "run()",
                "begin()"
            ],

            answer: 1,

            challenge:
                "Write a Java program that prints your name.",

            hint:
                "Use System.out.println().",

            solution: `class Main
{
    public static void main(String[] args)
    {
        System.out.println("Your Name");
    }
}`
        },


        "beginner-2": {
            title: "Variables & Data Types",
            level: "Beginner",
            description:
                "Learn how Java stores different types of data.",

            explanation: `
                <p>
                    Java is statically typed, so variables have
                    declared types.
                </p>

                <p>
                    Common primitive types include int, double,
                    char and boolean.
                </p>
            `,

            code: `int age = 18;

double price = 25.5;

char grade = 'A';

boolean student = true;`,

            output: `age = 18
price = 25.5
grade = A
student = true`,

            question:
                "Which type is commonly used for whole numbers in Java?",

            options: [
                "double",
                "char",
                "int",
                "boolean"
            ],

            answer: 2,

            challenge:
                "Create an int variable and display its value.",

            hint:
                "Use System.out.println().",

            solution: `int age = 15;

System.out.println(age);`
        },


        "beginner-3": {
            title: "Input & Output",
            level: "Beginner",
            description:
                "Learn how Java displays information and receives input.",

            explanation: `
                <p>
                    System.out.println() is commonly used to display output.
                </p>

                <p>
                    The Scanner class can be used to receive user input.
                </p>
            `,

            code: `import java.util.Scanner;

Scanner input = new Scanner(System.in);

System.out.print("Enter your name: ");

String name = input.nextLine();

System.out.println("Hello " + name);`,

            output: `Enter your name: Alex
Hello Alex`,

            question:
                "Which class is commonly used for keyboard input in Java?",

            options: [
                "Input",
                "Scanner",
                "Reader",
                "Keyboard"
            ],

            answer: 1,

            challenge:
                "Ask the user for their name and print a greeting.",

            hint:
                "Use Scanner.",

            solution: `Scanner input = new Scanner(System.in);

String name = input.nextLine();

System.out.println("Hello " + name);`
        },


        "beginner-4": {
            title: "Conditional Statements",
            level: "Beginner",
            description:
                "Learn how Java programs make decisions.",

            explanation: `
                <p>
                    Java uses if, else if and else to make decisions.
                </p>
            `,

            code: `int age = 18;

if (age >= 18)
{
    System.out.println("Adult");
}
else
{
    System.out.println("Not an adult");
}`,

            output: `Adult`,

            question:
                "Which keyword starts a condition in Java?",

            options: [
                "if",
                "when",
                "check",
                "condition"
            ],

            answer: 0,

            challenge:
                "Check whether a number is positive or negative.",

            hint:
                "Compare the number with zero.",

            solution: `int number = 10;

if (number >= 0)
{
    System.out.println("Positive");
}
else
{
    System.out.println("Negative");
}`
        },


        "beginner-5": {
            title: "Loops",
            level: "Beginner",
            description:
                "Learn how to repeat instructions in Java.",

            explanation: `
                <p>
                    Java provides for, while and do-while loops.
                </p>
            `,

            code: `for (int i = 1; i <= 5; i++)
{
    System.out.println(i);
}`,

            output: `1
2
3
4
5`,

            question:
                "What is the purpose of a loop?",

            options: [
                "Repeat instructions",
                "Delete data",
                "Create hardware",
                "Stop Java"
            ],

            answer: 0,

            challenge:
                "Print numbers from 1 to 10 using a loop.",

            hint:
                "Use a for loop.",

            solution: `for (int i = 1; i <= 10; i++)
{
    System.out.println(i);
}`
        },


        "beginner-6": {
            title: "Methods",
            level: "Beginner",
            description:
                "Learn how to create reusable methods in Java.",

            explanation: `
                <p>
                    A method is a block of code designed to perform
                    a specific task.
                </p>
            `,

            code: `static int add(int a, int b)
{
    return a + b;
}

int result = add(5, 3);

System.out.println(result);`,

            output: `8`,

            question:
                "Which keyword sends a value back from a method?",

            options: [
                "send",
                "return",
                "back",
                "output"
            ],

            answer: 1,

            challenge:
                "Create a method that returns the sum of two numbers.",

            hint:
                "Use int as the return type.",

            solution: `static int add(int a, int b)
{
    return a + b;
}`
        },


        "intermediate-1": {
            title: "Arrays",
            level: "Intermediate",
            description:
                "Learn how to store multiple values in Java.",

            explanation: `
                <p>
                    An array stores multiple values of the same type.
                </p>

                <p>
                    Java array indexes start at zero.
                </p>
            `,

            code: `int[] numbers = {10, 20, 30, 40, 50};

System.out.println(numbers[0]);
System.out.println(numbers[4]);`,

            output: `10
50`,

            question:
                "What is the first index of a Java array?",

            options: [
                "0",
                "1",
                "-1",
                "5"
            ],

            answer: 0,

            challenge:
                "Create an integer array containing five values.",

            hint:
                "Use int[] numbers.",

            solution: `int[] numbers = {1, 2, 3, 4, 5};

for (int number : numbers)
{
    System.out.println(number);
}`
        },


        "intermediate-2": {
            title: "Classes & Objects",
            level: "Intermediate",
            description:
                "Learn the foundation of object-oriented programming in Java.",

            explanation: `
                <p>
                    A class defines the structure and behavior of objects.
                </p>

                <p>
                    An object is an instance of a class.
                </p>
            `,

            code: `class Student
{
    String name;
}

Student student = new Student();

student.name = "Alex";

System.out.println(student.name);`,

            output: `Alex`,

            question:
                "What is an object?",

            options: [
                "An instance of a class",
                "A loop",
                "A data type only",
                "A package"
            ],

            answer: 0,

            challenge:
                "Create a Student class with a name field.",

            hint:
                "Use the class keyword.",

            solution: `class Student
{
    String name;
}`
        },


        "advanced-1": {
            title: "Inheritance",
            level: "Advanced",
            description:
                "Learn how one Java class can inherit features from another.",

            explanation: `
                <p>
                    Inheritance allows a class to acquire fields
                    and methods from another class.
                </p>

                <p>
                    Java uses the extends keyword for class inheritance.
                </p>
            `,

            code: `class Animal
{
    void sound()
    {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal
{
}`,

            output:
                `Dog inherits sound() from Animal.`,

            question:
                "Which keyword is used for class inheritance in Java?",

            options: [
                "inherits",
                "extends",
                "parent",
                "superclass"
            ],

            answer: 1,

            challenge:
                "Create a Dog class that extends Animal.",

            hint:
                "Use extends.",

            solution: `class Dog extends Animal
{
}`
        },


        "advanced-2": {
            title: "Polymorphism",
            level: "Advanced",
            description:
                "Understand how the same method call can behave differently.",

            explanation: `
                <p>
                    Polymorphism allows one interface or method call
                    to represent different implementations.
                </p>
            `,

            code: `class Animal
{
    void sound()
    {
        System.out.println("Animal");
    }
}

class Dog extends Animal
{
    void sound()
    {
        System.out.println("Dog");
    }
}`,

            output: `Dog`,

            question:
                "What does polymorphism allow?",

            options: [
                "Different implementations through a common interface",
                "Only one class",
                "Only integers",
                "Removing methods"
            ],

            answer: 0,

            challenge:
                "Override a method in a child class.",

            hint:
                "Create the same method in the child class.",

            solution: `class Dog extends Animal
{
    @Override
    void sound()
    {
        System.out.println("Dog");
    }
}`
        }

    },


    /* =====================================================
       JAVASCRIPT
       ===================================================== */

    javascript: {

        "beginner-1": {
            title: "JavaScript Basics",
            level: "Beginner",
            description:
                "Learn the fundamentals of JavaScript programming.",

            explanation: `
                <p>
                    JavaScript is widely used to create interactive
                    web pages.
                </p>

                <p>
                    It can run in browsers and other JavaScript
                    environments.
                </p>
            `,

            code: `console.log("Hello, World!");`,

            output: `Hello, World!`,

            question:
                "Which function commonly displays a message in the console?",

            options: [
                "print()",
                "console.log()",
                "display()",
                "writeScreen()"
            ],

            answer: 1,

            challenge:
                "Write JavaScript code that displays your name.",

            hint:
                "Use console.log().",

            solution: `console.log("Your Name");`
        },


        "beginner-2": {
            title: "Variables & Data Types",
            level: "Beginner",
            description:
                "Learn how JavaScript stores and works with data.",

            explanation: `
                <p>
                    JavaScript provides let, const and var
                    for declaring variables.
                </p>

                <p>
                    Modern JavaScript generally uses let and const.
                </p>
            `,

            code: `let age = 18;

const name = "Alex";

let student = true;

console.log(age);
console.log(name);
console.log(student);`,

            output: `18
Alex
true`,

            question:
                "Which keyword is commonly used for a variable that can be reassigned?",

            options: [
                "let",
                "const",
                "fixed",
                "static"
            ],

            answer: 0,

            challenge:
                "Create a variable containing your name and display it.",

            hint:
                "Use let or const with console.log().",

            solution: `const name = "Alex";

console.log(name);`
        },


        "beginner-3": {
            title: "Operators",
            level: "Beginner",
            description:
                "Learn arithmetic and comparison operators in JavaScript.",

            explanation: `
                <p>
                    Operators are used to perform calculations
                    and comparisons.
                </p>
            `,

            code: `let a = 10;
let b = 3;

console.log(a + b);
console.log(a * b);
console.log(a % b);`,

            output: `13
30
1`,

            question:
                "What is the result of 10 + 5?",

            options: [
                "15",
                "5",
                "50",
                "105"
            ],

            answer: 0,

            challenge:
                "Create two numbers and print their sum.",

            hint:
                "Use the + operator.",

            solution: `let a = 10;
let b = 5;

console.log(a + b);`
        },


        "beginner-4": {
            title: "Conditions",
            level: "Beginner",
            description:
                "Learn how JavaScript makes decisions.",

            explanation: `
                <p>
                    JavaScript uses if, else if and else
                    for decision making.
                </p>
            `,

            code: `let age = 18;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Not an adult");
}`,

            output: `Adult`,

            question:
                "Which keyword starts a condition in JavaScript?",

            options: [
                "if",
                "when",
                "check",
                "condition"
            ],

            answer: 0,

            challenge:
                "Check whether a number is positive or negative.",

            hint:
                "Compare the number with zero.",

            solution: `let number = 10;

if (number >= 0) {
    console.log("Positive");
} else {
    console.log("Negative");
}`
        },


        "beginner-5": {
            title: "Loops",
            level: "Beginner",
            description:
                "Learn how to repeat instructions using loops.",

            explanation: `
                <p>
                    Loops allow JavaScript to execute code repeatedly.
                </p>
            `,

            code: `for (let i = 1; i <= 5; i++) {
    console.log(i);
}`,

            output: `1
2
3
4
5`,

            question:
                "What is the main purpose of a loop?",

            options: [
                "Repeat instructions",
                "Delete variables",
                "Create hardware",
                "Stop JavaScript"
            ],

            answer: 0,

            challenge:
                "Print numbers from 1 to 10 using a loop.",

            hint:
                "Use a for loop.",

            solution: `for (let i = 1; i <= 10; i++) {
    console.log(i);
}`
        },


        "beginner-6": {
            title: "Functions",
            level: "Beginner",
            description:
                "Learn how to create reusable functions in JavaScript.",

            explanation: `
                <p>
                    A function is a reusable block of code
                    designed to perform a task.
                </p>
            `,

            code: `function greet() {
    console.log("Hello!");
}

greet();`,

            output: `Hello!`,

            question:
                "Which keyword is commonly used to declare a function?",

            options: [
                "function",
                "def",
                "method",
                "func"
            ],

            answer: 0,

            challenge:
                "Create a function that prints your favourite language.",

            hint:
                "Use the function keyword.",

            solution: `function favouriteLanguage() {
    console.log("JavaScript");
}

favouriteLanguage();`
        },


        "intermediate-1": {
            title: "Arrays",
            level: "Intermediate",
            description:
                "Learn how to store multiple values in JavaScript.",

            explanation: `
                <p>
                    An array is a collection of values.
                </p>

                <p>
                    JavaScript arrays use zero-based indexing.
                </p>
            `,

            code: `const numbers = [10, 20, 30];

console.log(numbers[0]);
console.log(numbers[2]);`,

            output: `10
30`,

            question:
                "What is the first index of a JavaScript array?",

            options: [
                "0",
                "1",
                "-1",
                "10"
            ],

            answer: 0,

            challenge:
                "Create an array containing five numbers.",

            hint:
                "Use square brackets.",

            solution: `const numbers = [1, 2, 3, 4, 5];

console.log(numbers);`
        },


        "intermediate-2": {
            title: "Objects",
            level: "Intermediate",
            description:
                "Learn how JavaScript stores related information using objects.",

            explanation: `
                <p>
                    An object stores data using properties and values.
                </p>
            `,

            code: `const student = {
    name: "Alex",
    age: 18
};

console.log(student.name);`,

            output: `Alex`,

            question:
                "What does a JavaScript object contain?",

            options: [
                "Only numbers",
                "Properties and values",
                "Only loops",
                "Only functions"
            ],

            answer: 1,

            challenge:
                "Create an object representing a student.",

            hint:
                "Add name and age properties.",

            solution: `const student = {
    name: "Alex",
    age: 18
};

console.log(student);`
        },


        "advanced-1": {
            title: "DOM Manipulation",
            level: "Advanced",
            description:
                "Learn how JavaScript can interact with HTML elements.",

            explanation: `
                <p>
                    The DOM represents the structure of an HTML document.
                </p>

                <p>
                    JavaScript can use the DOM to find and change
                    elements on a web page.
                </p>
            `,

            code: `const heading = document.querySelector("h1");

heading.textContent = "CodePath";`,

            output:
                `The heading changes to CodePath.`,

            question:
                "What does DOM stand for?",

            options: [
                "Document Object Model",
                "Data Object Method",
                "Digital Object Manager",
                "Document Order Model"
            ],

            answer: 0,

            challenge:
                "Select an HTML heading and change its text using JavaScript.",

            hint:
                "Use document.querySelector().",

            solution: `const heading = document.querySelector("h1");

heading.textContent = "Hello CodePath";`
        },


        "advanced-2": {
            title: "Asynchronous JavaScript",
            level: "Advanced",
            description:
                "Understand how JavaScript handles operations that finish later.",

            explanation: `
                <p>
                    Asynchronous JavaScript allows operations to continue
                    without blocking other work.
                </p>

                <p>
                    Promises and async/await are commonly used for
                    asynchronous programming.
                </p>
            `,

            code: `async function loadData() {
    const response = await fetch("/data");
    const data = await response.json();

    console.log(data);
}`,

            output:
                `Data is loaded asynchronously.`,

            question:
                "Which keyword is commonly used with await?",

            options: [
                "async",
                "wait",
                "promise",
                "future"
            ],

            answer: 0,

            challenge:
                "Create an async function that uses await.",

            hint:
                "Place async before the function declaration.",

            solution: `async function example() {
    const result = await Promise.resolve("Done");

    console.log(result);
}

example();`
        }

    }

};


/* =========================================================
   4. GET LANGUAGE LESSONS
   ========================================================= */

const languageLessons =
    lessons[language] || lessons.python;


/* =========================================================
   5. GET CURRENT LESSON
   ========================================================= */

const validTopic =
    Object.prototype.hasOwnProperty.call(
        languageLessons,
        topicId
    );

const currentTopicId =
    validTopic
        ? topicId
        : Object.keys(languageLessons)[0];

const currentLesson =
    languageLessons[currentTopicId];


/* =========================================================
   6. PAGE ELEMENTS
   ========================================================= */

const languageElement =
    document.getElementById("languageName");

const levelElement =
    document.getElementById("levelName");

const topicElement =
    document.getElementById("topicName");

const titleElement =
    document.getElementById("topicTitle");

const descriptionElement =
    document.getElementById("topicDescription");


/* =========================================================
   7. UPDATE HEADER
   ========================================================= */

if (languageElement) {
    languageElement.textContent =
        languageNames[language] || "Python";
}

if (levelElement) {
    levelElement.textContent =
        currentLesson.level;
}

if (topicElement) {
    topicElement.textContent =
        currentLesson.title;
}

if (titleElement) {
    titleElement.textContent =
        currentLesson.title;
}

if (descriptionElement) {
    descriptionElement.textContent =
        currentLesson.description;
}


/* =========================================================
   8. LEARN SECTION
   ========================================================= */

const learnSection =
    document.getElementById("learnSection");

if (learnSection) {

    let contentArea =
        learnSection.querySelector(
            ".lesson-content-area"
        );

    if (!contentArea) {

        contentArea =
            document.createElement("div");

        contentArea.className =
            "lesson-content-area";

        learnSection.appendChild(
            contentArea
        );
    }

    contentArea.innerHTML =
        currentLesson.explanation;
}


/* =========================================================
   9. EXAMPLE SECTION
   ========================================================= */

const exampleSection =
    document.getElementById("exampleSection");

if (exampleSection) {

    const codeElement =
        exampleSection.querySelector("code");

    const outputElement =
        exampleSection.querySelector(
            ".output-box pre"
        );

    if (codeElement) {
        codeElement.textContent =
            currentLesson.code;
    }

    if (outputElement) {
        outputElement.textContent =
            currentLesson.output;
    }
}


/* =========================================================
   10. PRACTICE QUESTION
   ========================================================= */

const questionElement =
    document.querySelector(
        ".question-card h3"
    );

const optionsContainer =
    document.querySelector(".options");

if (questionElement) {

    questionElement.textContent =
        currentLesson.question;
}

if (optionsContainer) {

    optionsContainer.innerHTML = "";

    currentLesson.options.forEach(
        (option, index) => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className =
                "answer-option";

            button.dataset.index =
                String(index);

            button.textContent =
                option;

            optionsContainer.appendChild(
                button
            );
        }
    );
}


/* =========================================================
   11. ANSWER CHECKING
   ========================================================= */

let selectedAnswer = null;

const feedback =
    document.getElementById(
        "answerFeedback"
    );

const checkAnswer =
    document.getElementById(
        "checkAnswer"
    );


function getAnswerButtons() {

    return document.querySelectorAll(
        ".answer-option"
    );
}


getAnswerButtons().forEach(button => {

    button.addEventListener(
        "click",
        () => {

            getAnswerButtons().forEach(
                item => {
                    item.classList.remove(
                        "selected"
                    );
                }
            );

            button.classList.add(
                "selected"
            );

            selectedAnswer =
                Number(button.dataset.index);

            if (feedback) {

                feedback.textContent = "";

                feedback.className =
                    "answer-feedback";
            }
        }
    );

});


if (checkAnswer) {

    checkAnswer.addEventListener(
        "click",
        () => {

            if (selectedAnswer === null) {

                if (feedback) {

                    feedback.textContent =
                        "Please select an answer.";

                    feedback.className =
                        "answer-feedback error";
                }

                return;
            }


            if (
                selectedAnswer ===
                currentLesson.answer
            ) {

                if (feedback) {

                    feedback.textContent =
                        "✓ Correct! Well done.";

                    feedback.className =
                        "answer-feedback success";
                }

            } else {

                if (feedback) {

                    feedback.textContent =
                        "✗ Incorrect. Try again.";

                    feedback.className =
                        "answer-feedback error";
                }
            }

        }
    );
}


/* =========================================================
   12. CHALLENGE
   ========================================================= */

const challengeText =
    document.querySelector(
        ".challenge-content > p"
    );

const hintText =
    document.querySelector(
        ".challenge-hint span"
    );

const solutionCode =
    document.querySelector(
        ".solution-box code"
    );


if (challengeText) {

    challengeText.textContent =
        currentLesson.challenge;
}

if (hintText) {

    hintText.textContent =
        currentLesson.hint;
}

if (solutionCode) {

    solutionCode.textContent =
        currentLesson.solution;
}


/* =========================================================
   13. SHOW / HIDE SOLUTION
   ========================================================= */

const showSolution =
    document.getElementById(
        "showSolution"
    );

const solutionBox =
    document.getElementById(
        "solutionBox"
    );


if (
    showSolution &&
    solutionBox
) {

    showSolution.addEventListener(
        "click",
        () => {

            const isVisible =
                solutionBox.classList.toggle(
                    "show"
                );

            showSolution.textContent =
                isVisible
                    ? "Hide Example Solution"
                    : "Show Example Solution";
        }
    );
}


/* =========================================================
   14. PROGRESS TRACKING
   ========================================================= */

const progressKey =
    `codepath-${language}-${currentTopicId}`;

const completeButton =
    document.getElementById(
        "completeTopic"
    );


function updateProgress() {

    const completed =
        localStorage.getItem(
            progressKey
        ) === "completed";

    const percentage =
        completed ? 100 : 0;


    const progressText =
        document.getElementById(
            "topicProgress"
        );

    const progressFill =
        document.getElementById(
            "topicProgressFill"
        );

    const sidebarProgress =
        document.getElementById(
            "sidebarProgress"
        );

    const sidebarFill =
        document.getElementById(
            "sidebarProgressFill"
        );


    if (progressText) {

        progressText.textContent =
            `${percentage}%`;
    }


    if (progressFill) {

        progressFill.style.width =
            `${percentage}%`;
    }


    if (sidebarProgress) {

        sidebarProgress.textContent =
            `${percentage}%`;
    }


    if (sidebarFill) {

        sidebarFill.style.width =
            `${percentage}%`;
    }


    if (completeButton) {

        completeButton.classList.toggle(
            "completed",
            completed
        );

        completeButton.textContent =
            completed
                ? "✓ Topic Completed"
                : "✓ Mark as Completed";
    }
}


updateProgress();


if (completeButton) {

    completeButton.addEventListener(
        "click",
        () => {

            localStorage.setItem(
                progressKey,
                "completed"
            );

            updateProgress();
        }
    );
}


/* =========================================================
   15. TOPIC NAVIGATION
   ========================================================= */

const topicList =
    Object.keys(languageLessons);

const currentIndex =
    topicList.indexOf(
        currentTopicId
    );


const previousButton =
    document.getElementById(
        "previousTopic"
    );

const nextButton =
    document.getElementById(
        "nextTopic"
    );


function goToTopic(id) {

    window.location.href =
        `topic.html?language=${encodeURIComponent(
            language
        )}&topic=${encodeURIComponent(id)}`;
}


/* =========================================================
   16. PREVIOUS TOPIC
   ========================================================= */

if (previousButton) {

    if (currentIndex > 0) {

        previousButton.disabled = false;

        previousButton.addEventListener(
            "click",
            () => {

                goToTopic(
                    topicList[
                        currentIndex - 1
                    ]
                );

            }
        );

    } else {

        previousButton.disabled = true;
        previousButton.setAttribute(
            "aria-disabled",
            "true"
        );
    }
}


/* =========================================================
   17. NEXT TOPIC
   ========================================================= */

if (nextButton) {

    if (
        currentIndex <
        topicList.length - 1
    ) {

        nextButton.disabled = false;

        nextButton.addEventListener(
            "click",
            () => {

                goToTopic(
                    topicList[
                        currentIndex + 1
                    ]
                );

            }
        );

    } else {

        nextButton.disabled = true;

        nextButton.setAttribute(
            "aria-disabled",
            "true"
        );
    }
}


/* =========================================================
   18. NAVIGATION BUTTON STYLING
   ========================================================= */

function updateNavigationButton(
    button
) {

    if (!button) {
        return;
    }

    if (button.disabled) {

        button.style.opacity = "0.4";
        button.style.cursor =
            "not-allowed";

    } else {

        button.style.opacity = "1";
        button.style.cursor =
            "pointer";
    }
}


updateNavigationButton(
    previousButton
);

updateNavigationButton(
    nextButton
);


/* =========================================================
   19. SIDEBAR ACTIVE LINK
   ========================================================= */

const sidebarLinks =
    document.querySelectorAll(
        ".lesson-navigation a"
    );


sidebarLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            sidebarLinks.forEach(
                item => {
                    item.classList.remove(
                        "active"
                    );
                }
            );

            link.classList.add(
                "active"
            );
        }
    );

});


/* =========================================================
   20. SCROLL SPY
   ========================================================= */

const sections = [
    document.getElementById("learnSection"),
    document.getElementById("exampleSection"),
    document.getElementById("conceptSection"),
    document.getElementById("practiceSection"),
    document.getElementById("challengeSection")
].filter(Boolean);


function updateActiveSection() {

    let currentSection = null;

    const scrollPosition =
        window.scrollY + 180;


    sections.forEach(section => {

        if (
            section.offsetTop <=
            scrollPosition
        ) {
            currentSection =
                section;
        }

    });


    if (!currentSection) {
        return;
    }


    sidebarLinks.forEach(link => {

        link.classList.remove(
            "active"
        );

        if (
            link.getAttribute("href") ===
            `#${currentSection.id}`
        ) {

            link.classList.add(
                "active"
            );
        }

    });
}


window.addEventListener(
    "scroll",
    updateActiveSection,
    { passive: true }
);


/* =========================================================
   21. LANGUAGE VALIDATION
   ========================================================= */

if (!lessons[language]) {

    console.warn(
        `Unknown language "${language}". Python was loaded instead.`
    );
}


/* =========================================================
   22. INVALID TOPIC REDIRECT
   ========================================================= */

if (!validTopic) {

    console.warn(
        `Unknown topic "${topicId}". Loaded "${currentTopicId}" instead.`
    );

    const correctedURL =
        `topic.html?language=${encodeURIComponent(
            language
        )}&topic=${encodeURIComponent(
            currentTopicId
        )}`;

    window.history.replaceState(
        {},
        "",
        correctedURL
    );
}


/* =========================================================
   23. FINAL LOG
   ========================================================= */

console.log(
    `CodePath: ${
        languageNames[language] || "Python"
    } → ${currentLesson.title}`
);