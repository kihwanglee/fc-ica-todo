# 프론트엔드 구현 (React + Vite + TypeScript + MUI)

---

## 디렉터리 구조

```
frontend/
├── src/
│   ├── api/
│   │   └── todos.ts          # API 클라이언트
│   ├── components/
│   │   ├── TodoInputForm.tsx # TODO 입력 폼
│   │   ├── TodoItem.tsx      # TODO 아이템 카드
│   │   └── TodoList.tsx      # TODO 리스트 (로딩/에러/빈 상태 포함)
│   ├── types/
│   │   └── todo.ts           # TypeScript 타입 정의
│   ├── App.tsx               # 메인 앱 컴포넌트
│   ├── main.tsx              # 진입점
│   └── index.css             # 전역 스타일
├── package.json
└── vite.config.ts
```

---

## 주요 파일 설명

### `types/todo.ts`
- Todo 관련 TypeScript 타입 정의
- `TodoStatus`, `Todo`, `CreateTodoRequest`, `UpdateTodoRequest`

### `api/todos.ts`
- Axios 기반 API 클라이언트
- React Query와 함께 사용할 함수들
- `getTodos`, `createTodo`, `updateTodo`, `deleteTodo`

### `components/TodoInputForm.tsx`
- TODO 제목 입력 필드와 추가 버튼
- React Query `useMutation` 사용
- 성공 시 입력 필드 초기화 및 리스트 갱신

### `components/TodoItem.tsx`
- 개별 TODO 아이템 카드
- 상태 선택 드롭다운 (MUI Select)
- 삭제 버튼 (MUI IconButton)
- React Query `useMutation`으로 상태 변경 및 삭제

### `components/TodoList.tsx`
- TODO 리스트 표시
- React Query `useQuery`로 데이터 조회
- 로딩/에러/빈 상태 UI 구현
  - 로딩: `CircularProgress`
  - 에러: `Alert`
  - 빈 상태: `Typography`

### `App.tsx`
- QueryClientProvider 설정
- MUI Container로 레이아웃
- TodoInputForm과 TodoList 렌더링

---

## 실행 방법

### 1. 의존성 설치
```bash
cd frontend
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

### 3. 브라우저 접속
- http://localhost:5173

---

## 주요 기능

- ✅ TODO 추가 (TextField + Button)
- ✅ TODO 상태 변경 (Select 드롭다운)
- ✅ TODO 삭제 (IconButton)
- ✅ 로딩 상태 표시
- ✅ 에러 상태 표시
- ✅ 빈 상태 표시
- ✅ React Query로 서버 상태 관리
- ✅ MUI 컴포넌트 사용

---

## API 연동

- Base URL: `http://localhost:8000`
- React Query로 자동 캐싱 및 갱신
- Optimistic updates 없음 (단순화)

