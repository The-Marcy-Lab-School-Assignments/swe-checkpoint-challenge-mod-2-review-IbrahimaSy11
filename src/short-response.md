# Short Response

## Question 1

For each scenario, identify whether the relationship is **inheritance** or **composition**, and provide a brief explanation.

For example, a `Notification` and an `EmailNotification` have an inheritance relationship because "an email notification is a type of notification". Meanwhile a library and a book have a composition relationship because "a library has many books".

1. A `House` class and a `Room` class
2. A `Bicycle` class and a `Vehicle` class
3. A `School` class and a `Teacher` class
4. A `Penguin` class and a `Bird` class
5. A `Order` class and an `OrderItem` class
6. A `CheckingAccount` class and a `BankAccount` class

### Response 1

1. **Composition** — a house _has_ rooms; rooms are parts of a house.
2. **Inheritance** — a bicycle _is a_ vehicle; it’s a specific type of vehicle.
3. **Composition** — a school _has_ teachers; teachers are not a type of school.
4. **Inheritance** — a penguin _is a_ bird; it’s a specialized kind of bird.
5. **Composition** — an order _has_ order items; items make up the order.
6. **Inheritance** — a checking account _is a_ bank account; it’s a specialized version.

---

## Question 2

When designing a class, you must decide which properties should be **public** and which should be **private**.

a) What is the purpose of making a property private?

b) In the `Library` class from Problem 2, the `books` and `checkedOut` arrays are private while the `name` property is public. Explain why this design choice makes sense. What could go wrong if `books` and `checkedOut` were public?

### Response 2

a) Making a property private prevents it from being accessed or modified directly from outside the class. This protects the internal state of the object, enforces rules through methods, and helps prevent bugs caused by invalid or unexpected changes.

b) The `name` property is safe to be public because reading or changing it does not break how the library works. However, `books` and `checkedOut` represent the library’s core internal state, so they should be private.
If they were public, outside code could remove books, add duplicates, move books incorrectly between arrays, or erase checkout history entirely. This would break the integrity of the library’s data and bypass any rules the class is supposed to enforce.

---

## Question 3

The following `BankAccount` class does **NOT** demonstrate good encapsulation. Review the code and answer the questions below.

```js
class BankAccount {
  constructor(ownerName, initialBalance) {
    this.ownerName = ownerName;
    this.balance = initialBalance;
    this.transactions = [];
  }

  deposit(amount) {
    this.balance += amount;
    this.transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    this.balance -= amount;
    this.transactions.push({ type: "withdrawal", amount });
  }
}

// Example usage that demonstrates the problem:
const account = new BankAccount("Alice", 1000);
account.balance = 1000000; // Uh oh! Anyone can modify the balance directly
account.transactions = []; // Uh oh! Transaction history can be erased
```

a) Identify which properties should be made private and explain why.

b) Rewrite the `BankAccount` class with proper encapsulation. Include:

- Private properties where appropriate
- Getter methods to access private data
- Any necessary modifications to existing methods

c) Explain why the `withdraw` method in the original code has a logic flaw, and fix it in your rewritten class.

### Response 3

a) `balance` and `transactions` should be private. The balance should only change through controlled methods like `deposit` and `withdraw`, and the transaction history should not be directly editable or erasable from outside the class.

b) Your rewritten class:

```js
class BankAccount {
  #ownerName;
  #balance;
  #transactions;

  constructor(ownerName, initialBalance) {
    this.#ownerName = ownerName;
    this.#balance = initialBalance;
    this.#transactions = [];
  }

  getOwnerName() {
    return this.#ownerName;
  }

  getBalance() {
    return this.#balance;
  }

  getTransactions() {
    return [...this.#transactions];
  }

  deposit(amount) {
    if (amount <= 0) {
      throw new Error("Deposit amount must be greater than 0");
    }
    this.#balance += amount;
    this.#transactions.push({ type: "deposit", amount });
  }

  withdraw(amount) {
    if (amount <= 0) {
      throw new Error("Withdrawal amount must be greater than 0");
    }
    if (amount > this.#balance) {
      throw new Error("Insufficient funds");
    }
    this.#balance -= amount;
    this.#transactions.push({ type: "withdrawal", amount });
  }
}
```

c) The original `withdraw` method allows the balance to go negative and does not validate the withdrawal amount. This means someone could withdraw more money than they have or even pass a negative number. The fixed version checks that the amount is positive and that sufficient funds exist before updating the balance.
