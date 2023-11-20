let ticketPrice = 9.99;
if(customer.cash >= ticketPrice || customer.hasVoucher) {
    ticketSold++;
}
console.log('Ticket sold', ticketSold);