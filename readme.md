Converting HTML Profile Card to JSX

Converting standard HTML markup into JSX syntax, used in React components

Converting HTML into valid JSX that can be used within a React component.

to begin the following command was run to get react setup:
npm create vite@latest my-profile-app -- --template react

Ran command:
npm install

in the app directory

ran command:
npm run dev

to start the server

JSX looks like HTML but lives inside JavaScript. Because class is a reserved keyword in JavaScript, we must use className instead.

We replace hard-coded text (like "Jane Doe") with curly braces {}. These braces tell React, "Stop reading this as text and start reading it as JavaScript."


Part 1 of HTML to JSX conversion

class becomes className: Since JSX is actually JavaScript, and class is a reserved word for JS classes, we use className.

The Trailing Slash: In HTML, <img ... > is fine. In JSX, you must use <img ... />.

Curly Braces {}: This is the "magic" part of JSX. When you write {name}, you are telling the code to stop treating the content as a string and start treating it as a JavaScript variable.

Part 2

Vite uses a complier called SWX to convert JSX tags into standard JavaScript functions.

