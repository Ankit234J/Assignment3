const prompt=require("prompt-sync")();
class Wallet{
  static count =0;
  static wallet={};
  constructor(Owner_name,balance){
    Wallet.count +=1;
    this.id =Wallet.count 
    this.Owner_name =Owner_name;
    this.balance=balance;
    if(balance <0){
      this.balance=0;
    }
    else{
      this.balance=balance;
    }
    Wallet.wallet[this.id]=this;
  }
  add_money(amount){
    this.balance =this.balance +amount;
    console.log(`Updated balance: ${this.balance}`);
  }
  spend_money(amount){
    if(this.balance >= amount){
      this.balance = this.balance -amount;
      console.log(`updated balance : ${this.balance}`);
    }
    else{
     console.log("Not enough money.");
    }
  }
  weeklyAllowance(amount){
   this.balance = this.balance + amount;
   console.log(`Balance : ${this.balance}`)
  }
  savingGoal(goalamount){
    if(this.balance >=goalamount){
      console.log("Reached");
    }else{
      console.log("Not reached");
    }
  }
  couponSystem(amount,coupon){
   let discount =amount * (coupon/100);
   let finalamount = amount -discount;
   if(finalamount <= this.balance){
    this.balance =this.balance -finalamount;
    console.log(`Amount spent ${finalamount}`);
    console.log(`Reamining balance ${this.balance}`);
   }
   else{
    console.log("Not enough balance");
   }
  }
  displayinfo(){
    console.log(`Owner name is ${this.Owner_name} and current balance is ${this.balance}`);
  }
  discount(amount){
    let discountAmount = amount * 0.2;
    let final_amount =amount - discountAmount;
    this.balance =this.balance - final_amount;
    console.log(`Discount ${discountAmount}`);
    console.log(`Balance ${this.balance}`);
  }
};

let w1 =new Wallet("Ankit",200);
let w2 = new Wallet("Rahul",450);
let w3 = new Wallet("Jaiswal",100);
let w4 = new Wallet("Rahul1",300);

while(true){
  console.log("Total wallets are");
  console.log("0- Exit");
  for(const[id ,value] of Object.entries(Wallet.wallet)){
    console.log(`${id} - ${value.Owner_name}`);
  }

  const select = Number(prompt("Choice the wallet:"))
  if(select==0){
    break;
  }
  const wallet = Wallet.wallet[select];

while (true){
 console.log("Enter any number :\n 1- Add money \n 2- Spend money \n 3- weekly allowance \n 4- Discount \n 5- Exit");
 let number = prompt("Enter your choice number :");
 console.log(number);
 if(number == 1){
 let num1 = prompt("Enter a amount to add :");
 wallet.add_money(Number(num1));
 }
 else if(number ==2){
  let num2 = prompt("Enter a amount to spend: ");
  wallet.spend_money(Number(num2));
 }
 else if(number == 3){
 let num3 = prompt("Enter a amount to weekly allowance: ");
  wallet.weeklyAllowance(Number(num3));
 }
 else if(number ==4){
  let num4 = prompt("Enter a amount to Discount: ");
  wallet.discount(Number(num4));
 }
 else if(number ==5){
 break;
 }
 else{
  console.log("Invalid choice ");
 }
}
}


// let w2 = new Wallet("Ram",200);
// w1.add_money(600);
// w2.add_money(200);
// w1.spend_money(100);
// w2.spend_money(300);

// console.log(w1.displayinfo());
// console.log(w2.displayinfo());
// let w3 = (w1.balance + w2.balance);
// console.log(w3);
// let w4 = (w1.balance > w2.balance);
// console.log(w4);
// let w5 = (w1.balance < w2.balance);
// console.log(w5);
// let w6 = (w1.balance == w2.balance);
// console.log(w6);


