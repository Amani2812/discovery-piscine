let customer = {
    cash: 15, 
    hasVoucher: true 
};
let ticketSold = 0;
if (customer.cash >= 9.99 || customer.hasVoucher) {
    ticketSold++;
    console.log('Ticket sold successfully!');
} else {
    console.log('Sorry, the customer cannot afford the ticket.');
}
console.log('Total tickets sold: ' + ticketSold);
