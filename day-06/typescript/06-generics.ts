// A generic function works with different types while preserving type safety.
function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string;
}

interface Employee {
  id: number;
  name: string;
}

const firstNumber = getFirstItem<number>([10, 20, 30]);
const firstName = getFirstItem<string>(["Asha", "Neel"]);

const response: ApiResponse<Employee[]> = {
  success: true,
  data: [
    { id: 1, name: "Asha" },
    { id: 2, name: "Neel" }
  ],
  message: "Employees loaded"
};

console.log(firstNumber, firstName);
console.log(response);
