import type { Hobby } from '@/types/hobby';

const hobbies: Hobby[] = [
  { id: 'climbing', name: '실내 클라이밍', category: '운동형', summary: '벽을 오르며 몸과 집중력을 함께 단련해요.', description: '홀드를 따라 한 동작씩 완성하는 실내 클라이밍은 전신 근력과 문제 해결의 즐거움을 동시에 느낄 수 있는 활동입니다. 초보자 강습이 잘 마련되어 있어 처음이어도 부담이 적어요.', difficulty: '입문', cost: '월 8만~15만원', supplies: ['운동복', '클라이밍화 (대여 가능)', '초크백'], image: 'https://picsum.photos/seed/hobbypick-climbing/900/620', duration: '1회 1~2시간' },
  { id: 'running', name: '러닝', category: '운동형', summary: '내 페이스로 달리며 하루의 리듬을 찾아요.', description: '장비와 장소의 부담이 적어 바로 시작하기 좋은 취미예요. 짧은 거리부터 천천히 늘리며 체력과 나만의 루틴을 만들어 보세요.', difficulty: '입문', cost: '초기 3만~10만원', supplies: ['러닝화', '편한 운동복', '물병'], image: 'https://picsum.photos/seed/hobbypick-running/900/620', duration: '주 2~3회, 30분' },
  { id: 'swimming', name: '수영', category: '운동형', summary: '물속에서 전신을 쓰며 가볍게 리프레시해요.', description: '관절 부담이 적은 전신 운동으로 체력과 호흡을 함께 키울 수 있어요. 강습을 통해 영법을 하나씩 익히는 재미도 큽니다.', difficulty: '보통', cost: '월 6만~12만원', supplies: ['수영복', '수경', '수모'], image: 'https://picsum.photos/seed/hobbypick-swimming/900/620', duration: '주 2~3회, 1시간' },
  { id: 'hiking', name: '등산', category: '운동형', summary: '주말 산길에서 풍경과 성취감을 만나요.', description: '가까운 둘레길부터 시작해 계절마다 달라지는 풍경을 즐겨보세요. 걷는 동안 자연스럽게 유산소 운동과 마음의 환기를 얻을 수 있습니다.', difficulty: '입문', cost: '초기 5만~20만원', supplies: ['트레킹화', '가벼운 배낭', '물과 간식'], image: 'https://picsum.photos/seed/hobbypick-hiking/900/620', duration: '반나절' },
  { id: 'chess', name: '체스', category: '지능형', summary: '몇 수 앞을 내다보는 전략의 재미를 느껴요.', description: '한 판마다 새로운 선택과 흐름이 펼쳐지는 전략 게임입니다. 온라인으로 가볍게 시작하고, 실력이 늘면 동호회 대국에도 도전할 수 있어요.', difficulty: '입문', cost: '무료~3만원', supplies: ['체스 세트 (선택)', '온라인 앱'], image: 'https://picsum.photos/seed/hobbypick-chess/900/620', duration: '한 판 10~40분' },
  { id: 'reading', name: '독서', category: '지능형', summary: '책 한 권으로 새로운 관점과 세계를 발견해요.', description: '관심 있는 주제의 책을 하루 몇 페이지씩 읽으며 지식과 생각을 넓혀보세요. 독서 모임에 참여하면 다양한 관점도 나눌 수 있습니다.', difficulty: '입문', cost: '월 0~3만원', supplies: ['읽고 싶은 책', '메모 도구'], image: 'https://picsum.photos/seed/hobbypick-reading/900/620', duration: '하루 20~30분' },
  { id: 'coding', name: '사이드 프로젝트', category: '지능형', summary: '작은 아이디어를 직접 작동하는 결과물로 만들어요.', description: '웹사이트, 자동화 도구, 앱 등 관심 있는 아이디어를 작게 구현해보세요. 만들고 고치는 과정에서 논리적 사고와 실전 기술이 쌓입니다.', difficulty: '보통', cost: '무료~월 5만원', supplies: ['컴퓨터', '개발 도구', '작은 아이디어'], image: 'https://picsum.photos/seed/hobbypick-coding/900/620', duration: '주 2~4시간' },
  { id: 'cooking', name: '홈쿠킹', category: '지능형', summary: '재료와 레시피를 탐구하며 나만의 한 끼를 만들어요.', description: '익숙한 메뉴 하나를 직접 만들어보는 것부터 시작해요. 재료의 조합과 조리법을 알아가는 과정이 작은 실험처럼 즐겁습니다.', difficulty: '입문', cost: '회당 1만~3만원', supplies: ['기본 조리 도구', '식재료', '레시피'], image: 'https://picsum.photos/seed/hobbypick-cooking/900/620', duration: '1회 1~2시간' },
  { id: 'pottery', name: '도예', category: '예술형', summary: '흙을 빚어 세상에 하나뿐인 물건을 만들어요.', description: '손끝의 감각으로 흙을 다듬고 형태를 완성하는 차분한 창작 활동입니다. 공방 원데이 클래스에서 기본 도구와 소성을 경험할 수 있어요.', difficulty: '입문', cost: '원데이 4만~8만원', supplies: ['앞치마', '편한 복장'], image: 'https://picsum.photos/seed/hobbypick-pottery/900/620', duration: '1회 2~3시간' },
  { id: 'drawing', name: '드로잉', category: '예술형', summary: '주변의 장면을 관찰하고 나만의 선으로 기록해요.', description: '연필 한 자루로 시작해 매일 보는 사물과 풍경을 그려보세요. 잘 그리는 것보다 천천히 관찰하고 표현하는 즐거움이 먼저입니다.', difficulty: '입문', cost: '초기 1만~5만원', supplies: ['스케치북', '연필', '지우개'], image: 'https://picsum.photos/seed/hobbypick-drawing/900/620', duration: '하루 20분부터' },
  { id: 'photography', name: '사진', category: '예술형', summary: '빛과 구도를 찾아 일상의 순간을 담아요.', description: '스마트폰 카메라로도 충분히 시작할 수 있어요. 빛과 구도를 의식하며 익숙한 장소를 새롭게 바라보는 재미를 느껴보세요.', difficulty: '보통', cost: '무료~장비 별도', supplies: ['스마트폰 또는 카메라', '사진 편집 앱'], image: 'https://picsum.photos/seed/hobbypick-photography/900/620', duration: '산책하며 1시간' },
  { id: 'guitar', name: '어쿠스틱 기타', category: '예술형', summary: '좋아하는 노래를 직접 연주하며 작은 무대를 열어요.', description: '기본 코드 몇 개를 익히면 좋아하는 곡을 연주할 수 있습니다. 짧은 연습을 꾸준히 이어가며 손끝에서 음악이 만들어지는 기쁨을 느껴보세요.', difficulty: '보통', cost: '초기 8만~20만원', supplies: ['어쿠스틱 기타', '튜너', '피크'], image: 'https://picsum.photos/seed/hobbypick-guitar/900/620', duration: '하루 15~30분' },
];

export async function getHobbies() {
  return hobbies;
}

export async function getHobbyById(id: string) {
  return hobbies.find((hobby) => hobby.id === id) ?? null;
}