interface User {
  name: string;
  age: number;
  isMember: boolean;
}

function greetUser(user: User): string {
  if (user.isMember) {
    return `Welcome back, ${user.name}!`;
  } else {
    return `Hello, ${user.name}. Join us to enjoy more features!`;
  }
}

const user1: User = {
  name: "Alice",
  age: 30,
  isMember: true
};

console.log(greetUser(user1));