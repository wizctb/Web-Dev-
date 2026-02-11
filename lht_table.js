"use strict";

/*
   New Perspectives on HTML5 and CSS3, 8th Edition
   Tutorial 10
   Review Assignment

   Author: 
   Date:   

	
*/

let thisDay = new Date("August 30, 2018");


var tableHTML = "<table id='eventTable'>";
tableHTML += "<caption>Upcoming Events</caption>";
tableHTML += "<tr><th>Date</th><th>Event</th><th>Price</th> </tr>";






var endDate = new Date(thisDay.getTime() + 14 * 24 * 60 * 60 * 1000);


for (var i = 0; i < eventDates.length; i++) {

   var eventDate = new Date(eventDates[i]);


   var eventDay = eventDate.toDateString();


   var eventTime = eventDate.toLocaleTimeString();


   if (thisDay <= eventDate && eventDate <= endDate) {

      tableHTML += `<tr>
                        <td>${eventDay} @ ${eventTime}</td>
                        <td>${eventDescriptions[i]}</td>
                        <td>${eventPrices[i]}</td>
                    </tr>`;
   }
}


tableHTML += `</table>`;


document.getElementById('eventList').innerHTML = tableHTML;
