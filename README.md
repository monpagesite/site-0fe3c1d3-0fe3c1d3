# 빛나는 학원 - 공식 웹사이트

20년 입시 전문 강사진과 소수정예 수업으로 초·중·고 학생의 성장을 함께 만들어갑니다.

## 🎯 프로젝트 개요

빛나는 학원의 공식 마케팅 웹사이트입니다. 학원의 교육 철학, 커리큘럼, 합격 실적, 상담 신청 등을 한눈에 확인할 수 있습니다.

## ✨ 주요 특징

- **명문대 합격률 92%** - 2024학년도 실제 입시 결과
- **소수정예 1:4 수업** - 학생 한 명 한 명을 세심하게 관리
- **20년 경력 전문 강사진** - 명문대 출신, 입시 전문가들의 맞춤 교육
- **온·오프라인 병행** - 대면 수업 + 온라인 복습의 하이브리드 시스템

## 🛠️ 기술 스택

- **Framework**: Vite + React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Noto Sans KR, Noto Serif KR

## 📦 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:5173)
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 미리보기
npm run preview

# 린팅
npm run lint
```

## 📁 프로젝트 구조

```
src/
├── components/          # React 컴포넌트
│   ├── Header.tsx      # 네비게이션 헤더
│   ├── HeroSection.tsx # 히어로 섹션
│   ├── TrustProofSection.tsx
│   ├── CoursesSection.tsx
│   ├── FeaturesSection.tsx
│   ├── ResultsSection.tsx
│   ├── ContactSection.tsx
│   └── Footer.tsx
├── lib/
│   └── siteContent.ts  # 사이트 콘텐츠 데이터
├── App.tsx             # 메인 앱 컴포넌트
├── main.tsx            # 진입점
└── index.css           # 전역 스타일
```

## 🎨 디자인 시스템

### 컬러 팔레트

- **Primary**: #FF6B35 (따뜻한 코랄 오렌지 - 에너지, 성장)
- **Secondary**: #F7931E (황금빛 앰버 - 성취, 우수성)
- **Accent**: #2A9D8F (틸 그린 - 신뢰, 안정)
- **Background**: #FFF8F0 (따뜻한 크림)
- **Surface**: #FFEFD5 (연한 피치 크림)
- **Text**: #2D3142 (차콜 네이비)

### 타이포그래피

- **제목**: Noto Serif KR (세리프 - 학술적, 신뢰감)
- **본문**: Noto Sans KR (산세리프 - 깔끔함, 가독성)

## 📱 반응형 디자인

- 모바일 우선 접근
- Tailwind CSS 브레이크포인트 (sm, md, lg) 사용
- 모든 화면 크기에서 최적화된 경험 제공

## 🚀 배포

Vercel을 통해 자동 배포됩니다:

```bash
npm run build
# dist/ 폴더가 생성됩니다
```

## 📞 문의

- **전화**: 02-1234-5678
- **이메일**: contact@shiningacademy.kr
- **주소**: 서울특별시 강남구 테헤란로 123 빛나는빌딩 3층
- **카카오톡**: @빛나는학원

## 📄 라이선스

© 2024 빛나는 학원. All rights reserved.

---

**Built with ❤️ by MonstarX**
