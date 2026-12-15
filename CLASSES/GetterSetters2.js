class BankAccount {
    constructor (balance = 0){
        this.balance = balance;
    }
    deposit (amount){
        if (amount<0){
            throw new Error ('Invalid deposit amount');
        } else {
            this.balance = this._balance + amount;
        }
    }
    withdraw (amount){
        if (amount<=0){
            throw new Error ('Invalid withdraw amount');
        } else{
            this.balance = this._balance - amount;
        }
    }
    get balance (){
        return this._balance;
    }
      set balance(value) {
        if (value < 0) {
            console.log("Invalid Amount!");
        } else {
            this._balance = value;
        }
    }
}

const account1 = new BankAccount(1000);

account1.deposit(500);
console.log(account1.balance);  // 1500

account1.withdraw(200);
console.log(account1.balance);  // 1300

account1.withdraw(2000);        // Invalid Amount!
console.log(account1.balance);  // 1300