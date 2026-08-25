const MAXIMUM_GRADE = 20;
const NO_GRADES_LABEL = "aucune note";

const studentRecords = [
  { name: "Ada", grades: [15, 18, 17] },
  { name: "Linus", grades: undefined },
  { name: "Grace", grades: [19, 16, 18] },
];

function calculateAverage(grades) {
  if (!Array.isArray(grades) || grades.length === 0) {
    return null;
  }

  const total = grades.reduce((sum, grade) => sum + grade, 0);
  return total / grades.length;
}

function formatAverage(average) {
  if (average === null) {
    return NO_GRADES_LABEL;
  }

  return `${average.toFixed(2)}/${MAXIMUM_GRADE}`;
}

function formatStudentResult({ name, grades }) {
  return `${name}: ${formatAverage(calculateAverage(grades))}`;
}

const averageReport = studentRecords.map(formatStudentResult).join("\n");

console.log(averageReport);
