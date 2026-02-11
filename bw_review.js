"use strict";

/*
   New Perspectives on HTML5, CSS3, and JavaScript 6th Edition
   Tutorial 11
   Case Problem 1

   Author: 
   Date:   
   
   Filename: bw_review.js
	
   Functions List:

   init()
      Initializes the contents of the web page and sets up the
      event handlers.
      
   lightStars(e)
      Function that colors the stars representing the user rating
      for the book.
      
   turnOffStars(e)
      Function that restores the stars to empty colors, removing
      the user rating for the book.

   updateCount()
      Updates the count of characters in the wordCountBox
      element.

   countCharacters(textStr)
      Returns the number of a non-whitespace characters
      within textStr

      
*/

// Event handler to run the init() function when the page is loaded
window.onload = init;

function init() {
   // Declare the stars variable containing an object collection of reviewing stars
   var stars = document.querySelectorAll('span#stars img');

   // Loop through the star collection to add event listeners for mouseenter
   for (var i = 0; i < stars.length; i++) {
      stars[i].style.cursor = 'pointer'; // Change cursor style
      stars[i].addEventListener('mouseenter', lightStars); // Add event listener for mouseenter
   }

   // Add event listener for the comment text area box to run the updateCount() function
   document.getElementById('comment').addEventListener('keyup', updateCount);
}

function lightStars(event) {
   var starNumber = event.target.alt; // Get rating value from alt attribute
   var stars = document.querySelectorAll('span#stars img'); // Object collection of stars

   // Loop to light up stars based on the rating
   for (var i = 0; i < starNumber; i++) {
      stars[i].src = 'bw_star2.png'; // Change src attribute to lit star image
   }

   // Loop to unlight remaining stars
   for (var i = starNumber; i < 5; i++) {
      stars[i].src = 'bw_star.png'; // Change src attribute to unlit star image
   }

   // Update rating input box value
   document.getElementById('rating').value = starNumber + ' stars';

   // Add event listener to keep selected stars lit when mouse leaves
   event.target.addEventListener('mouseleave', turnOffStars);
   // Remove event listener to prevent unlighting when star is clicked
   event.target.removeEventListener('mouseleave', turnOffStars);
}


function turnOffStars(event) {
   var stars = document.querySelectorAll('span#stars img'); // Object collection of stars

   // Loop to unlight all stars
   for (var i = 0; i < stars.length; i++) {
      stars[i].src = 'bw_star.png'; // Change src attribute to unlit star image
   }

   // Reset rating input box value
   document.getElementById('rating').value = '';

}


function updateCount() {
   var commentText = document.getElementById('comment').value; // Get comment text
   var charCount = countCharacters(commentText); // Count characters
   var wordCountBox = document.getElementById('wordCount'); // Reference to wordCount input box

   // Update wordCount input box value
   wordCountBox.value = charCount + '/1000';

   // Change style based on character count
   if (charCount > 1000) {
      wordCountBox.style.color = 'white'; // White font color
      wordCountBox.style.backgroundColor = 'red'; // Red background color
   } else {
      wordCountBox.style.color = 'black'; // Black font color
      wordCountBox.style.backgroundColor = 'white'; // White background color
   }
}


// JavaScript file for Online Bookworms Review Page

// Event handler to run the init() function when the page is loaded
window.onload = init;

// Initialize function to define event listeners
function init() {
   // Declare the stars variable containing an object collection of reviewing stars
   var stars = document.querySelectorAll('span#stars img');

   // Loop through the star collection to add event listeners for mouseenter
   for (var i = 0; i < stars.length; i++) {
      stars[i].style.cursor = 'pointer'; // Change cursor style
      stars[i].addEventListener('mouseenter', lightStars); // Add event listener for mouseenter
   }

   // Add event listener for the comment text area box to run the updateCount() function
   document.getElementById('comment').addEventListener('keyup', updateCount);
}

// Function to color stars when the user hovers over them
function lightStars(event) {
   var starNumber = event.target.alt; // Get rating value from alt attribute
   var stars = document.querySelectorAll('span#stars img'); // Object collection of stars

   // Loop to light up stars based on the rating
   for (var i = 0; i < starNumber; i++) {
      stars[i].src = 'bw_star2.png'; // Change src attribute to lit star image
   }

   // Loop to unlight remaining stars
   for (var i = starNumber; i < 5; i++) {
      stars[i].src = 'bw_star.png'; // Change src attribute to unlit star image
   }

   // Update rating input box value
   document.getElementById('rating').value = starNumber + ' stars';

   // Add event listener to keep selected stars lit when mouse leaves
   event.target.addEventListener('mouseleave', turnOffStars);
   // Remove event listener to prevent unlighting when star is clicked
   event.target.removeEventListener('mouseleave', turnOffStars);
}

// Function to unlight stars when the mouse pointer leaves them
function turnOffStars(event) {
   var stars = document.querySelectorAll('span#stars img'); // Object collection of stars

   // Loop to unlight all stars
   for (var i = 0; i < stars.length; i++) {
      stars[i].src = 'bw_star.png'; // Change src attribute to unlit star image
   }

   // Reset rating input box value
   document.getElementById('rating').value = '';
}

// Function to update character count and style of wordCount input box
function updateCount() {
   var commentText = document.getElementById('comment').value; // Get comment text
   var charCount = countCharacters(commentText); // Count characters
   var wordCountBox = document.getElementById('wordCount'); // Reference to wordCount input box

   // Update wordCount input box value
   wordCountBox.value = charCount + '/1000';

   // Change style based on character count
   if (charCount > 1000) {
      wordCountBox.style.color = 'white'; // White font color
      wordCountBox.style.backgroundColor = 'red'; // Red background color
   } else {
      wordCountBox.style.color = 'black'; // Black font color
      wordCountBox.style.backgroundColor = 'white'; // White background color
   }
}

// Function to count characters in a string
function countCharacters(text) {
   return text.length; // Return the length of the text string
}










/*=================================================================*/

function countCharacters(textStr) {
   var commentregx = /\s/g;
   var chars = textStr.replace(commentregx, "");
   return chars.length;
}   