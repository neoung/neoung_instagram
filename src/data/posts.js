const imageExtensions = {
  1: 'png',
  2: 'jpg',
  3: 'jpg',
  4: 'png',
  5: 'jpg',
  6: 'jpg',
  7: 'jpg',
  8: 'jpg',
  9: 'jpg',
  10: 'jpg',
}

const users = [
  { username: 'travel_lover', profile: 'woman.png', name: '김여행' },
  { username: 'photo_daily', profile: 'man.png', name: '이사진' },
  { username: 'cafe_hunter', profile: 'woman.png', name: '박카페' },
  { username: 'nature_pic', profile: 'man.png', name: '최자연' },
  { username: 'city_walker', profile: 'woman.png', name: '정도시' },
  { username: 'foodie_kr', profile: 'man.png', name: '한맛집' },
  { username: 'sunset_view', profile: 'woman.png', name: '윤노을' },
  { username: 'weekend_vibe', profile: 'man.png', name: '서주말' },
  { username: 'moment_capture', profile: 'woman.png', name: '임순간' },
  { username: 'daily_snap', profile: 'man.png', name: '강일상' },
]

const captions = [
  '오늘도 좋은 하루 ✨ #일상 #감성',
  '렌즈에 담은 순간 📸 #사진 #기록',
  '분위기 좋은 곳에서 ☕ #카페 #힐링',
  '자연 속에서 recharge 🌿 #자연 #휴식',
  '도시의 밤은 또 다른 매력 🌃 #야경',
  '맛있는 건 공유해야죠 🍽️ #맛집 #foodie',
  '노을이 예쁜 날 🌅 #sunset #golden',
  '주말은 이렇게 보내기 🎉 #weekend',
  '소소한 행복을 기록해요 💫 #moment',
  '오늘의 한 컷 📷 #daily #snap',
]

const initialCommentPool = [
  { username: 'cafe_hunter', text: '너무 좋아요! 😍' },
  { username: 'photo_daily', text: '분위기 최고네요 ✨' },
  { username: 'city_walker', text: '저도 가보고 싶어요' },
  { username: 'foodie_kr', text: '완전 예쁘다' },
  { username: 'sunset_view', text: '색감 미쳤어요 🔥' },
  { username: 'weekend_vibe', text: '어디인지 알려주세요!' },
  { username: 'moment_capture', text: '오늘도 좋은 하루 되세요' },
  { username: 'daily_snap', text: '사진 잘 찍으시네요 👏' },
  { username: 'nature_pic', text: '힐링 되는 사진이에요' },
  { username: 'travel_lover', text: '저장해둘게요!' },
]

function getInitialComments(index) {
  const count = 2 + (index % 4)
  return Array.from({ length: count }, (_, i) => ({
    id: `${index}-${i}`,
    username: initialCommentPool[(index + i) % initialCommentPool.length].username,
    text: initialCommentPool[(index + i + 2) % initialCommentPool.length].text,
  }))
}

export const posts = users.map((user, index) => {
  const num = index + 1
  const ext = imageExtensions[num]
  const initialComments = getInitialComments(index)
  return {
    id: num,
    username: user.username,
    name: user.name,
    profileImage: `/images/${user.profile}`,
    image: `/images/img${String(num).padStart(2, '0')}.${ext}`,
    caption: captions[index],
    likes: 120 + index * 87,
    initialComments,
    timeAgo: `${(index % 23) + 1}시간 전`,
  }
})

export const stories = [
  { username: '내 스토리', profile: 'woman.png', isOwn: true },
  ...users.slice(0, 8).map((user) => ({
    username: user.username,
    profile: user.profile,
    isOwn: false,
  })),
]
