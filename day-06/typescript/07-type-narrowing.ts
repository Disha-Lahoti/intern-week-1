type EmployeeId = number | string;

function printId(id: EmployeeId): void {
  // typeof is a type guard; TypeScript narrows the union inside each branch.
  if (typeof id === "string") {
    console.log(id.toUpperCase());
  } else {
    console.log(id.toFixed(0));
  }
}

interface FullTimeEmployee {
  kind: "full-time";
  name: string;
  annualSalary: number;
}

interface ContractEmployee {
  kind: "contract";
  name: string;
  hourlyRate: number;
}

type Worker = FullTimeEmployee | ContractEmployee;

function describeWorker(worker: Worker): string {
  // Discriminated union narrows the type using the kind property.
  if (worker.kind === "full-time") {
    return `${worker.name} earns ${worker.annualSalary} per year.`;
  }
  return `${worker.name} earns ${worker.hourlyRate} per hour.`;
}

function isFullTime(worker: Worker): worker is FullTimeEmployee {
  return worker.kind === "full-time";
}

printId("emp-12");
printId(12);

const worker: Worker = {
  kind: "contract",
  name: "Ishaan",
  hourlyRate: 800
};

console.log(describeWorker(worker));
console.log("Is full-time:", isFullTime(worker));
