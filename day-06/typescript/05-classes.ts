class EmployeeRecord {
  // public is the default; private prevents direct access outside the class.
  constructor(
    public readonly id: number,
    public name: string,
    private monthlySalary: number
  ) {}

  getAnnualSalary(): number {
    return this.monthlySalary * 12;
  }

  updateMonthlySalary(newSalary: number): void {
    if (newSalary <= 0) {
      throw new Error("Salary must be greater than zero.");
    }
    this.monthlySalary = newSalary;
  }
}

class Manager extends EmployeeRecord {
  constructor(
    id: number,
    name: string,
    monthlySalary: number,
    public teamSize: number
  ) {
    super(id, name, monthlySalary);
  }
}

const manager = new Manager(1, "Ananya", 80000, 5);
manager.updateMonthlySalary(85000);

console.log(manager.name);
console.log("Annual salary:", manager.getAnnualSalary());
console.log("Team size:", manager.teamSize);
