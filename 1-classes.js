class Student {
  constructor(name, level) {
    this.name = name;
    this.level = level;
  }

  details() {
    return `${this.name} is in level ${this.level}`;
  }
}

const s1 = new Student("Adekoya Dominion", 200);
console.log(s1.details());