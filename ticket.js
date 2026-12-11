//sanzona-cinema
const cinemaName = "Kino 10X";
const movieTitle = "Space Crystal";
const hallNumber = 3;
const startTime = "19:30";

console.log("Cinema: " + cinemaName);
console.log("Movie: " + movieTitle);
console.log("Hall: " + hallNumber);
console.log("Time: " + startTime);

const guestName = "Nino";
const rowNumber = 5;
let seatNumber = 12;
let ticketPrice = 15;
let isVip = false;

console.log(`===== ${cinemaName} =====
Movie: ${movieTitle}
Hall: ${hallNumber} | Time: ${startTime}
Guest: ${guestName}
Seat: row ${rowNumber}, seat ${seatNumber}
Price: ${ticketPrice} GEL
VIP: ${isVip}
====================`);

console.log(
  typeof movieTitle,
  typeof hallNumber,
  typeof startTime,
  typeof isVip
);

const friendSeat = 13;
let temp = seatNumber;
seatNumber = friendSeat;
friendSeatValue = temp; 

const discount = 5;
let price = 25;
price = price - discount;
console.log(`Final price: ${price} GEL`);
console.log(`Discount: ${discount} GEL`);
let seat = 7;
seat = 8;
console.log(seat);
const friend1Price = 15;
const friend2Price = 15;
const groupTotal = ticketPrice + friend1Price + friend2Price;
console.log(`Group total: ${groupTotal} GEL`);