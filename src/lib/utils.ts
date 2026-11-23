// Format a number as Bangladeshi Taka, for example 3500 -> "৳3,500".
export function formatTaka(amount: number): string {
  return "৳" + amount.toLocaleString("en-US");
}

// Get the first letter of each word, for example "Rahim Uddin" -> "RU".
export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter((word) => word.length > 0)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
}
