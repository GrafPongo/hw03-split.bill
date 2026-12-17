// bill.js split the bill 
const billamount = '23';
const friend = 4
const wallet = 160
const bill = Number(billamount);
console.log(`ძმაკაცების რაოდენობა ${friend}`)
console.log(`გადასახადი ${bill}`)
console.log(`ჩვენი საძმოს მაყუთი ${wallet}`)
// nashti da titoeuls ramdeni aqvs gadasaxadi
const lefttopay = bill % friend;
const foreach = (bill - lefttopay) / friend
const friendsTwo = 3
const leftForOtherFriends = bill % friendsTwo
const forOtherFriendEach = (bill - leftForOtherFriends) / friendsTwo
console.log(`სხვა საძმოს რამდენი აქვს გადასახადი ${forOtherFriendEach}`)
console.log(`ნაშთი ${lefttopay}`)
console.log(`თითო ძმაკაცმა რამდენი უნდა დადოს ${foreach}`)

// გაიმოოტანს "NaN" რადგან სიტყვაა და  არა ციფრი
console.log(Number('ten'))
// ძმაკაცების რაოდენობის შემოწმება
if (friend % 2 === 0)   {
    console.log("მეგობრების რაოდენობა ლუწია")
}else {
    console.log("ლუწი არაა, ანუ კენტია")
}

// ორი პირობის შემოწმება && გამოყენებით
if (wallet >= bill && bill  >  0) {
    console.log("გადახდა შესაძ₾ოა")
} else{ 
    console.log("დენეგ ნეტუ ვერ გადაიხდი")

}
