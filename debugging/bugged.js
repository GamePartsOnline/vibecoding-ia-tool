const students = [
  { name: "Ada", scores: [15, 18, 17] },
  { name: "Linus", scores: undefined },
  { name: "Grace", scores: [19, 16, 18] },
];

function calculateAverage(scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    return null;
  }

  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}

students.forEach((student) => {
  const average = calculateAverage(student.scores);

  if (average === null) {
    console.log(`${student.name}: aucune note`);
    return;
  }

  console.log(`${student.name}: ${average.toFixed(2)}/20`);
});
