function bmi(weight, height) {
  bmiCalc = weight / (height ** 2);
  if (bmiCalc <= 18.5) {
    return "Underweight"
  } else if (bmiCalc <= 25.0) {
    return "Normal"
  } else if (bmiCalc <= 30.0) {
    return "Overweight"
  } else if (bmiCalc > 30) {
    return "Obese"
  }
}

console.log(bmi(50, 1.80));

