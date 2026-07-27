const fs = require("fs");

let warnings = {};

try {
  warnings = JSON.parse(fs.readFileSync("members.json"));
} catch {
  warnings = {};
}

function warn(user) {
  if (!warnings[user]) warnings[user] = 0;

  warnings[user]++;

  fs.writeFileSync("members.json", JSON.stringify(warnings, null, 2));

  if (warnings[user] >= 2) {
    console.log(`${user} should be removed from the group.`);
  } else {
    console.log(`${user} has been warned.`);
  }
}

// Example
warn("John");
