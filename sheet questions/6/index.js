function enteryourgrade() {
  let score = +prompt("enter your grade");
  let goodattendance = confirm("do you have good attendance");
  let grade;
  let status;
  if (goodattendance == true) {
    score += 3;
  }
  if (score > 100) {
    score = 100;
  }
  console.log("your score is " + score);

    if (score >= 50 && score < 65) {
      grade = "D";
    } else if (score >= 65 && score < 75) {
      grade = "C";
    } else if (score >= 75 && score < 85) {
      grade = "B";
    } else if (score >= 85) {
      grade = "A";
    } else {
      grade = "F";
    }

    console.log("your grade is " + grade);

    if (score >= 50) {
      status = "pass";
    }
    else {
        status = "fail";
    }
    console.log("your status is " + status);
}
