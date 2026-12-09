/*
 * 활동지 칸 정의. 원본 docx 양식(4쪽)과 같은 순서·문구·칸 높이입니다.
 * boxMm : 활동지에서 칸 높이(mm) / rows : 입력창 줄 수
 * flow  : 칸이 여러 쪽에 이어짐(boxMm 배열). 앞 칸이 차면 다음 쪽 칸으로 자동으로 넘어갑니다.
 */
window.FIELDS = {
  career:     { label: "0. 나의 관심 분야와 진로", boxMm: 21.4, rows: 3,
                hint: "관심 분야, 희망 학과나 직업을 적으세요. 아직 고민 중이라면 마음이 가는 지구과학 현상을 적어도 좋습니다." },
  topic:      { label: "1. 선정한 탐구 주제 또는 질문", boxMm: 23.5, rows: 3 },
  unit:       { label: "2. 탐구 주제/질문과 관련된 단원과 교과 내용", boxMm: 39.7, rows: 5 },
  reason:     { label: "3. 이 주제/질문을 선정한 이유", boxMm: 64, rows: 7,
                hint: "수업에서 궁금했던 점은 무엇이며, 어떤 것을 알고 싶어서 해당 주제를 선정했나요?" },
  inquiry:    { label: "4. 탐구한 내용 정리", flow: true, boxMm: [213, 213], rows: 20,
                contLabel: "4. 탐구한 내용 정리 (이어서)",
                hint: "내가 선정한 탐구 주제 및 질문에 대해 탐구하고, 내가 탐구한 내용 및 새롭게 학습한 내용을 정리해서 작성합니다. 어려운 전문 용어보다는 나의 말로 이해한 내용을 작성하는 것이 더 좋습니다." },
  conclusion: { label: "5. 탐구 결론", boxMm: 50.8, rows: 6,
                hint: "4번에서 작성한 탐구 내용을 3~4문장 정도로 요약하거나, 1번에서 설정한 질문에 대한 답을 작성합니다." },
  learned:    { label: "6. 새롭게 알게 된 점/깨달은 점", boxMm: 55.6, rows: 6,
                hint: "탐구를 통해 새롭게 알게 된 점이나 깨달은 점을 작성합니다." },
  careerLink: { label: "7. 탐구를 통해 알게 된 점을 나의 진로와 연결지어 보기", boxMm: 57.2, rows: 6,
                hint: "탐구 주제와 자신의 진로가 연관성이 있는 경우 작성하면 됩니다. 탐구를 통해 알게 된 지식이 내 관심 분야나 진로에선 어떻게 활용되고 연관성이 있을지 작성합니다." },
};

// 쪽 구성. "inquiry#1" = 4번 칸의 두 번째(이어서) 부분
window.PAGES = [
  { color: "#225450", num: "01", title: "탐구 주제 선정하기", items: ["nameLine", "career", "topic", "unit", "reason"] },
  { color: "#305872", num: "02", title: "탐구 내용 작성하기", items: ["inquiry#0"] },
  { color: "#305872", num: "02", title: "탐구 내용 작성하기", items: ["inquiry#1"] },
  { color: "#564968", num: "03", title: "탐구 돌아보기",     items: ["conclusion", "learned", "careerLink"] },
];

/*
 * 입력 화면의 질문 순서.
 * ask: 학생에게 보이는 질문(활동지 문구) / ph: 입력창 안내 문구
 * 활동지에 안내 문구가 없는 1·2번은 쓰기 쉽도록 질문을 덧붙였습니다.
 */
window.WIZARD = [
  { keys: ["career"], title: "0. 나의 관심 분야와 진로", ask: window.FIELDS.career.hint,
    ph: { career: "예) 기상예보관이 되어 대기과학과에 진학하고 싶다." } },
  { keys: ["topic"], title: "1. 선정한 탐구 주제 또는 질문",
    ask: "탐구하고 싶은 주제를 적거나, 궁금한 점을 질문 형태로 적으세요.",
    ph: { topic: "예) 엘니뇨가 발생한 해에 우리나라 겨울 기온은 실제로 높아질까?" } },
  { keys: ["unit"], title: "2. 탐구 주제/질문과 관련된 단원과 교과 내용",
    ask: "탐구 주제와 관련된 단원명과 핵심 개념을 적고, 수업에서 배운 내용을 간단히 정리하세요.",
    ph: { unit: "단원명과 핵심 개념 → 수업에서 배운 내용" } },
  { keys: ["reason"], title: "3. 이 주제/질문을 선정한 이유", ask: window.FIELDS.reason.hint,
    ph: { reason: "수업에서 궁금했던 점 → 알고 싶었던 것" } },
  { keys: ["inquiry"], title: "4. 탐구한 내용 정리",
    ask: window.FIELDS.inquiry.hint + " 글이 길어지면 활동지 다음 쪽(이어서) 칸으로 자동으로 넘어갑니다.",
    ph: {} },
  { keys: ["conclusion"], title: "5. 탐구 결론", ask: window.FIELDS.conclusion.hint,
    ph: { conclusion: "탐구 내용을 3~4문장 정도로 요약" } },
  { keys: ["learned"], title: "6. 새롭게 알게 된 점/깨달은 점", ask: window.FIELDS.learned.hint,
    ph: {} },
  { keys: ["careerLink"], title: "7. 탐구를 통해 알게 된 점을 나의 진로와 연결지어 보기", ask: window.FIELDS.careerLink.hint,
    ph: {} },
];
