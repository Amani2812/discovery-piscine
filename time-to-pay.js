let ticketPrice = 9.99;
if(CustomElementRegistry.cash >= ticketPrice || CustomElementRegistry.hasVoucher) {
    ticketSold++;
}
console.log('Ticket sold', ticketSold);