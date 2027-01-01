   'use strict';


   let numberInQuestionItem;
   let oldNumberInQuestionItem;
   let numberInQuestionItemUserAnswer;
   let numberInQuestionItemCorrectAnswer;
   let targetLanguage = "English";
   let range = numberDictionary.length;
   let numberOfHints = 0;
   document.getElementById("language-english").style.outlineColor = "#8FA28A";
   document.getElementById("language-english").style.outlineColor = "#FFC570";
   document.getElementById("language-english").style.backgroundColor = "#FFE2AF";
   document.getElementById("language-english").style.outlineWidth = "3px";

   document.getElementById("range-all").style.outlineColor = "#8FA28A";
   document.getElementById("range-all").style.outlineColor = "#FFC570";
   document.getElementById("range-all").style.backgroundColor = "#FFE2AF";
   document.getElementById("range-all").style.outlineWidth = "3px";

   let numberOfQuestions = 1;
   let seconds = 0;
   let secondsTotal = 0;
   let secondsAverage = 0;
   let timerID = null;
   const numberInQuestionBox = document.querySelector("#number-in-question");
   const inputBox = document.querySelector("#input-area");
   const notificationBox = document.getElementById("notification-box");


   function languageChange() {
      document.getElementById("language-english").style.outlineColor = "#007979";
      document.getElementById("language-spanish").style.outlineColor = "#007979";
      document.getElementById("language-japanese").style.outlineColor = "#007979";
      document.getElementById("language-english").style.backgroundColor = "#FFFAF3";
      document.getElementById("language-spanish").style.backgroundColor = "#FFFAF3";
      document.getElementById("language-japanese").style.backgroundColor = "#FFFAF3";
      document.getElementById("language-english").style.outlineWidth = "2px";
      document.getElementById("language-spanish").style.outlineWidth = "2px";
      document.getElementById("language-japanese").style.outlineWidth = "2px";
      inputBox.focus();
      resetMode();
      newQuestion();
   }

   function languageSelectEnglish() {
      targetLanguage = "English";
      document.getElementById("language-english").style.outlineColor = "#FFC570";
      document.getElementById("language-english").style.backgroundColor = "#FFE2AF";
      document.getElementById("language-english").style.outlineWidth = "3px";
   }

   function languageSelectSpanish() {
      targetLanguage = "Spanish";
      document.getElementById("language-spanish").style.outlineColor = "#FFC570";
      document.getElementById("language-spanish").style.backgroundColor = "#FFE2AF";
      document.getElementById("language-spanish").style.outlineWidth = "3px";
   }

   function languageSelectJapanese() {
      targetLanguage = "Japanese";
      document.getElementById("language-japanese").style.outlineColor = "#FFC570";
      document.getElementById("language-japanese").style.backgroundColor = "#FFE2AF";
      document.getElementById("language-japanese").style.outlineWidth = "3px";
   }

   function rangeChange() {
      document.getElementById("range-all").style.outlineColor = "#007979";
      document.getElementById("range-1-10").style.outlineColor = "#007979";
      document.getElementById("range-1-100").style.outlineColor = "#007979";
      document.getElementById("range-all").style.backgroundColor = "#FFFAF3";
      document.getElementById("range-1-10").style.backgroundColor = "#FFFAF3";
      document.getElementById("range-1-100").style.backgroundColor = "#FFFAF3";
      document.getElementById("range-all").style.outlineWidth = "2px";
      document.getElementById("range-1-10").style.outlineWidth = "2px";
      document.getElementById("range-1-100").style.outlineWidth = "2px";
      inputBox.focus();
      resetMode();
   }

   function rangeSelectAll() {
      range = numberDictionary.length;
      newQuestion(); // Reset the question if the range is changed.
      document.getElementById("range-all").style.outlineColor = "#FFC570";
      document.getElementById("range-all").style.backgroundColor = "#FFE2AF";
      document.getElementById("range-all").style.outlineWidth = "3px";
   }

   function rangeSelect1_10() {
      range = 10;
      newQuestion(); // Reset the question if the range is changed.
      document.getElementById("range-1-10").style.outlineColor = "#FFC570";
      document.getElementById("range-1-10").style.backgroundColor = "#FFE2AF";
      document.getElementById("range-1-10").style.outlineWidth = "3px";
   }

   function rangeSelect1_100() {
      range = numberDictionary.length; // should be set at 100 once I actually add 100 options. Can't do that now or there will be null values.
      newQuestion(); // Reset the question if the range is changed.
      document.getElementById("range-1-100").style.outlineColor = "#FFC570";
      document.getElementById("range-1-100").style.backgroundColor = "#FFE2AF";
      document.getElementById("range-1-100").style.outlineWidth = "3px";
   }

   function newQuestion() {
      // numberInQuestionItem = numberDictionary[Math.floor(Math.random() * numberDictionary.length)]; back before range was an option

      while (numberInQuestionItem === oldNumberInQuestionItem) { // As long as the newly created numberInQuestionItem matches the previous value, a new one needs to be generated. WARNING! IF range = 1, THIS WILL BREAK THE CODE!
         numberInQuestionItem = numberDictionary[Math.floor(Math.random() * range)];
         console.log(numberInQuestionItem.question);
      }

      oldNumberInQuestionItem = numberInQuestionItem; // The newly created numberInQuestionItem gets remembered as OldNumberInQuestionItem. This will prevent a repeat if a new item is generated.
      numberInQuestionItemUserAnswer = numberInQuestionItem.question;
      numberInQuestionItemCorrectAnswer = numberInQuestionItem.answer;

      numberInQuestionBox.innerText = numberInQuestionItemUserAnswer;
      numberOfQuestions++;
      resetTimer();
   }

   function resetMode() {
      // This doesn't just reset a new question within the same mode, but effectively wipes out all progress upon switching modes and/or restarting.
      numberOfHints = 0;
      document.getElementById("hint-count-display").innerText = `Hints: ${numberOfHints}`;
      numberOfQuestions = 1;
      resetTimer();
      inputBox.value = "";
      inputBox.placeholder = "";
      seconds = 0;
      secondsTotal = 0;
      secondsAverage = 0;
      document.getElementById("timer-average-display").innerText = `Time Average: ${secondsAverage}`;
   }

   function timerDisplay() {
      document.getElementById("timer-display").innerText = `Time: ${seconds}`;
      if (seconds === 3) {
         notificationBox.style.visibility = "hidden";
      }
   }

   function timerStart() {
      if (timerID !== null) return;
      timerDisplay();
      timerID = setInterval(() => {
         seconds++;
         timerDisplay();
      }, 1000);
   }

   function resetTimer() {
      clearInterval(timerID);
      timerID = null;
      seconds = 0;
      timerStart();
   }

   timerStart();
   newQuestion();

   function hint() {
      numberOfHints++;
      document.getElementById("hint-count-display").innerText = `Hints: ${numberOfHints}`;
      let hint;
      let hintHidden = "???";
      if (targetLanguage === "English") {
         hint = numberInQuestionItem.answerEnglish[0];
      } else if (targetLanguage === "Spanish") {
         hint = numberInQuestionItem.answerSpanish[0];
      } else if (targetLanguage === "Japanese") {
         hint = numberInQuestionItem.answerJapanese[0];
      }

      while (true) {
         hint = String(hint);
         hintHidden = "";
         for (let i = 0; i < hint.length; i++) {
            if (hint[i] === `-` || hint[i] === ` `) {
               hintHidden += hint[i]; // Don't ever hide hyphens or spaces
            } else {
               hintHidden += (Math.random() < 0.5) ? `?` : hint[i]; // Do randomly hide other characters
            }
         }

         if (hintHidden.includes("?") && /[^\?]/.test(hintHidden)) {
            break; // hintHidden must contain at least one question mark but is not entirely question marks. If so, exit the loop.
         }
      }

      // alert(hintHidden);
      inputBox.value = "";
      inputBox.placeholder = hintHidden;
      inputBox.focus();
   }

   function correctAnswer() {
      // alert(`Correct! You got this in ${seconds} seconds!`);
      notificationBox.style.visibility = "visible";
      inputBox.value = "";

      //Calculate average time
      secondsTotal = secondsTotal + seconds;
      secondsAverage = (secondsTotal / numberOfQuestions).toFixed(2);
      document.getElementById("timer-average-display").innerText = `Time Average: ${secondsAverage}`;
      //End calculate average time

      newQuestion();
   }

   inputBox.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
         event.preventDefault();
      }
   });

   inputBox.addEventListener("keyup", (event) => {
      notificationBox.style.visibility = "hidden"; // Once a key is pressed, hide any remaining "Correct" notification.
      inputBox.placeholder = ""; // Once a key is pressed, hide any remaining placeholder text.

      numberInQuestionItemUserAnswer = inputBox.value;
      numberInQuestionItemUserAnswer = numberInQuestionItemUserAnswer.replaceAll(` `, ``); // Gets rid of any spaces, which helps lessen the need for so many dictionary variations.

      if (numberInQuestionItemUserAnswer === "todo" || numberInQuestionItemUserAnswer === "to do") { // Toggle visibility of To Do list
         document.getElementById("to-do").style.display = "flex";
      }

      let rightAnswer;
      if (targetLanguage === "English") {
         rightAnswer = numberInQuestionItem.answerEnglish;
      } else if (targetLanguage === "Spanish") {
         rightAnswer = numberInQuestionItem.answerSpanish;
      } else if (targetLanguage === "Japanese") {
         rightAnswer = numberInQuestionItem.answerJapanese;
      }

      console.log(`match your answer of ${numberInQuestionItemUserAnswer} with ${numberInQuestionItem.question}.`);
      console.log(`Possible answers include ${rightAnswer}.`);

      if (rightAnswer.includes(numberInQuestionItemUserAnswer)) {
         console.log(`correct. Your answer is ${numberInQuestionItemUserAnswer}.`);
         correctAnswer();
      } else {
         console.log(`wrong. Your answer is ${numberInQuestionItemUserAnswer}.`);
      }


   });