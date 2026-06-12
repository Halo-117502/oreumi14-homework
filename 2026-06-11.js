const scores = [85, 92, 58, 74, 66, 100, 43];

// 문제 1
console.log("문제1");
function getGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}
// 문제1. 등급구하기 결과 예시
console.log(getGrade(92)); // A
console.log(getGrade(74)); // C
console.log(getGrade(43)); // F

// 문제2
console.log("문제2");
function isPassed(score) {
  if (score >= 60) {
    return "합격";
  } else {
    return "불합격";
  }
}
// 문제2. 합격 여부 구하기 결과 예시
console.log(isPassed(85)); // true
console.log(isPassed(43)); // false

// 문제3
console.log("문제3");
function getAverage(scores) {
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }
  return total / scores.length;
}
// 문제 3. 평균 점수 구하기 결과 예시
console.log(getAverage(scores)); // 74

// 문제4
console.log("문제4");
function getPassedScores(scores) {
  return scores.filter((scores) => {
    return scores >= 60;
  });
}

// 문제 4. 합격 점수만 모으기 결과 예시
console.log(getPassedScores(scores));
// [85, 92, 74, 66, 100]

// 문제5
console.log("문제5");
function getScoreMessages(scores) {
  return scores.map((scores) => {
    return `${scores}점은 ${getGrade(scores)}등급입니다.`;
  });
}
// 문제 5. 점수 설명 문장 만들기 결과 예시
console.log(getScoreMessages(scores));

// 문제6
console.log("문제6");
function printScoreReport(scores) {
  return scores.forEach((scores) => {
    console.log(
      `${scores}점: ${getGrade(scores)}등급, ${isPassed(scores) ? "합격" : "불합격"}`,
    );
  });
}
// 문제 6. 전체 리포트 출력하기 결과 예시
printScoreReport(scores);

// 문제7
console.log("문제7");
function printSummary(scores) {
  console.log(`평균 점수: ${getAverage(scores)}점`);
  console.log(`합격 점수: ${getPassedScores(scores)}`);
  console.log("점수 설명:");
  getScoreMessages(scores).forEach(function (message) {
    console.log(message);
  });
}
let scores5 = [85, 92, 58, 74, 66, 100, 43];
// 문제 7. 전체 요약 정보 출력하기 결과 예시
printSummary(scores5);

// 도전 문제. 이름과 점수 연결하기
console.log("도전 문제");
const names = ["민수", "지은", "도윤", "서연", "하준", "유나", "지호"];
function printNamedScoreReport(names, scores) {
  names.forEach((name, index) => {
    const score = scores[index];
    const passStatus = isPassed(score) ? "합격" : "불합격";
    console.log(`${name}: ${score}점, ${getGrade(score)}등급, ${passStatus}`);
  });
}

// 도전문제 결과 예시
printNamedScoreReport(names, scores);
