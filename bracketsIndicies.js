let bookCollection = [
    ["1984", "Animal Farm", "To Kill a Mockingblird"],
    ["What Angels Fear", "Manners and Monsters", "A Curious Beginning"],
    ["The Watchmaker's Daughter", "Soulless", "The Last Necromancer"]
];
let row = 2;
for (let col = 0; col < bookCollection[row].length; col++) {
    console.log(bookCollection[row][col]);
}
// Expected output:
// The Watchmaker's Daughter
// Soulless
// The Last Necromancer
