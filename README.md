# Project 01 — Magic Answer Ball

My first Claude API call. A browser-based "ask anything" tool.

## What I built
This app takes the user's question, and uses an API call to Claude to get an answer. 
Changing the "system" prompt on line 28 will cause different styles of answer to be received

## What I learned
1. Claude API calls cost above the paid plan (I'm on Pro)
2. Make sure you copy your API key locally as the Claude developer console only gives it out once (then you have to regenerate it)

## How to run
1. Clone this repo
2. Add your API key to app.js
3. Open index.html in a browser

## Screenshot
![screenshot of the app](image.png)

## Additional enhancements that could be made
If I come back to this project later I may do one or all of the following: 
1. **Loading state** — disable the button and show "Thinking..." while waiting
2. **Clear button** — add a reset button that wipes the question and answer
3. **Multiple personalities** — add a dropdown to choose between 3 system prompt personas
4. **Answer history** — keep a list of the last 5 questions and answers on the page