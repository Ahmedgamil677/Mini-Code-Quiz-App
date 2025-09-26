# Coding Fundamentals Quiz Application

A simple, mobile-friendly web application designed to help high school students practice coding fundamentals.

## Features

- 5 multiple-choice questions about coding fundamentals and you can add/remove more questions.
- Timer counting down from 5 minutes
- Mobile/Tablet-responsive design Tested on various devices 
- Instant scoring upon completion
- No data storage or user tracking

## How to Run the Application

1. Download or clone the repository (GitHub Link Below)
2. Open the `index.html` file in a web browser
3. The quiz will load and be ready to use

**Alternatively, you can host the files on a web server.**

## Code Structure

The application consists of three main files:

### index.html
- Contains the structure of the quiz with three main screens:
  - Welcome screen with start button
  - Quiz screen with questions and options
  - Results screen with score and time taken

### styles.css
- Provides responsive styling for all screen sizes
- Uses a clean, modern design with clear visual feedback
- Implements mobile-first responsive design principles

### script.js
- Contains all quiz logic and functionality:
  - Question data storage
  - Timer implementation
  - Navigation between questions
  - Score calculation
  - Event handling

## How to Modify Questions or Answers

To modify the quiz questions:

1. Open the `script.js` file
2. Locate the `quizQuestions` array at the top of the file
3. Each question object has the following structure:

     question: "QUESTION text here",
     options: [
       "Option 0",
       "Option 1",
       "Option 2",
       "Option 3"
     ]
     correct Answer: 0 // Index of the correct answer (0-3)

4-Modify existing questions or add new ones following the same structure

5-Update the correctAnswer index to match the correct option (0-based index)

6-Save the changes and refresh the browser to see the updated quiz

**the code contains comments to help you understand each part of the functionalty and how to edit easily**

## Code under the Free License 

## GitHub Link:
https://github.com/Ahmedgamil677/Mini-Code-Quiz-App.git   