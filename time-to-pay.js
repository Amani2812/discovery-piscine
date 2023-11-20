customer = {
    cash: 15, 
    hasVoucher: false 
};
let ticketSold = 0; 
if (customer.cash >= 9.99 || customer.hasVoucher) {
    ticketSold++;
    console.log('Ticket sold successfully!');
} else {
    console.log('Sorry, the customer cannot afford the ticket.');
}
