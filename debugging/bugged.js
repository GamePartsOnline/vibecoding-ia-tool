const students = [
  { name: "Ada", scores: [15, 18, 17] },
  { name: "Linus", scores: undefined },
  { name: "Grace", scores: [19, 16, 18] },
];

function calculateAverage(scores) {
  const total = scores.reduce((sum, score) => sum + score, 0);
  return total / scores.length;
}

students.forEach((student) => {
  const average = calculateAverage(student.scores);
  console.log(`${student.name}: ${average.toFixed(2)}/20`);
});
