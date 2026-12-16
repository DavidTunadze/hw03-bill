// Friends are splitting the restourant bill.

const billText = "87";
const friends = 4;
const wallet = 35;
const tip = 15;

const bill = Number(billText);

const wholeSharePerFriend = Math.floor(bill / friends);
const billRemainder = bill % friends;

const isFriendsEven = friends % 2 === 0;

const tipAmount = (bill * tip) / 100;
const totalCollected = wallet * friends;
const leftAfterBill = totalCollected - bill;
const isValid = totalCollected >= bill && leftAfterBill >= tipAmount;

//Logs NaN (Not-a-Number) because "ten" is an English word, not numeric digits like "10".
const invalidNumber = Number("ten");

console.log(`
            Total amount payable: ${bill}
            Amount to be paid by each person: ${wholeSharePerFriend}
            How many lari remain undivided?: ${billRemainder}
            Refundable amount: ${leftAfterBill}
            The number of friends is even.: ${isFriendsEven}
            Bonus for service: ${tipAmount}
            Payment was successfully completed: ${isValid}
            A string cannot be converted into a number: ${invalidNumber}`);