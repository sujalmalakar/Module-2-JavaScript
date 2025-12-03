let candidateCount = Number(prompt("How many candidates?"));
let candidates = [];

for (let i = 0; i < candidateCount; i++) {
  let name = prompt("Enter candidate name:");
  candidates.push({ name: name, votes: 0 });
}

let voterCount = Number(prompt("How many voters?"));

for (let i = 0; i < voterCount; i++) {
  let vote = prompt("Who do you vote for? (leave empty for no vote)");

  if (vote === "") continue;

  for (let j = 0; j < candidates.length; j++) {
    if (candidates[j].name === vote) {
      candidates[j].votes++;
    }
  }
}

candidates.sort(function(a, b) {
  return b.votes - a.votes;
});

console.log("The winner is " + candidates[0].name +
            " with " + candidates[0].votes + " votes.");

console.log("results:");
for (let i = 0; i < candidates.length; i++) {
  console.log(candidates[i].name + ": " + candidates[i].votes + " votes");
}