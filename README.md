# TODO 웹앱 실행 가이드

30-40분 내에 라이브 데모로 완주 가능한 단일 사용자 TODO 웹 애플리케이션입니다.

---

## 기술 스택

- **Frontend**: React + Vite + TypeScript, MUI, React Query
- **Backend**: FastAPI, SQLAlchemy 2.0
- **Database**: PostgreSQL
- **실행 환경**: Docker Compose (DB), 로컬 개발

---

## 사전 요구사항

- Python 3.12+
- Node.js 18+
- Docker & Docker Compose
- uv (Python 패키지 관리자)

---

## 실행 방법

### 1. 데이터베이스 실행

```bash
# PostgreSQL 컨테이너 시작
docker-compose up -d

# 상태 확인
docker-compose ps
```

**예상 출력**: `todo_postgres` 컨테이너가 `Up` 상태여야 합니다.

---

### 2. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하세요:

```bash
# .env 파일 생성
cat > .env << EOF
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/todo_db
EOF
```

또는 직접 편집:
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/todo_db
```

---

### 3. 백엔드 실행

```bash
# 의존성 설치
uv sync

# 백엔드 서버 실행
cd backend
uv run python run.py
```

**예상 출력**:
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**API 문서 확인**:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

---

### 4. 프론트엔드 실행

**새 터미널 창에서**:

```bash
# 의존성 설치
cd frontend
npm install

# 개발 서버 실행
npm run dev
```

**예상 출력**:
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

### 5. 브라우저에서 확인

1. 브라우저에서 http://localhost:5173 접속
2. TODO 추가, 상태 변경, 삭제 기능 테스트

---

## 기능 테스트

### TODO 추가
1. 텍스트 입력 필드에 "프로젝트 기획" 입력
2. "추가" 버튼 클릭
3. TODO 리스트에 추가된 항목 확인

### 상태 변경
1. TODO 항목의 드롭다운에서 상태 선택
   - 계획됨 (planned)
   - 진행 중 (in_progress)
   - 완료 (done)
2. 선택 즉시 상태 변경 확인

### TODO 삭제
1. TODO 항목의 삭제 아이콘(🗑️) 클릭
2. 항목이 리스트에서 제거됨 확인

---

## 문제 해결

### PostgreSQL 연결 오류
```bash
# 컨테이너 상태 확인
docker-compose ps

# 로그 확인
docker-compose logs postgres

# 컨테이너 재시작
docker-compose restart postgres
```

### 백엔드 포트 충돌
- 포트 8000이 사용 중인 경우, `backend/run.py`에서 포트 변경

### 프론트엔드 포트 충돌
- 포트 5173이 사용 중인 경우, Vite가 자동으로 다른 포트 사용

### CORS 오류
- 백엔드 `app/main.py`에서 `allow_origins` 확인
- 프론트엔드 포트가 5173이 아닌 경우 해당 포트로 변경

---

## 중지 방법

### 프론트엔드
- 터미널에서 `Ctrl + C`

### 백엔드
- 터미널에서 `Ctrl + C`

### 데이터베이스
```bash
# 데이터 유지하며 중지
docker-compose down

# 데이터 삭제하며 중지
docker-compose down -v
```

---

## 프로젝트 구조

```
fc-ica-todo/
├── backend/              # FastAPI 백엔드
│   ├── app/
│   │   ├── main.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   └── routers/
│   └── run.py
├── frontend/             # React 프론트엔드
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
├── docker-compose.yml    # PostgreSQL 설정
├── .env                  # 환경 변수 (생성 필요)
├── pyproject.toml        # Python 의존성
└── README.md            # 이 파일
```

---

## 추가 문서

- `PRD.md`: 제품 요구사항 문서
- `UI_DESIGN.md`: UI 설계 문서
- `API_SPEC.md`: API 명세서
- `DB_DESIGN.md`: 데이터베이스 설계
- `BACKEND_IMPLEMENTATION.md`: 백엔드 구현 상세
- `FRONTEND_IMPLEMENTATION.md`: 프론트엔드 구현 상세
- `ENV_SETUP.md`: 실행 환경 구성 상세

---

## 다음 단계 (선택사항)

- [ ] TODO 제목 수정 기능
- [ ] 필터링 (상태별)
- [ ] 정렬 (생성일, 상태)
- [ ] 검색 기능
- [ ] 반응형 디자인

---

## 라이선스

이 프로젝트는 데모 목적으로 작성되었습니다.
