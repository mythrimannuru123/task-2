var marks=85;
var grade;
switch (true) {
  case (marks >= 90):
    grade = "A";
    break;
  case (marks >= 75):
     grade = "B";
     break;
  case (marks >= 60):
    grade = "C";
    break;
  default:
    grade = "f";
}
console.log("Grade: " + grade);

