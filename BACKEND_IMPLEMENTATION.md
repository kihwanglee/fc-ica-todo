# 백엔드 구현 (FastAPI)

---

## 디렉터리 구조

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py           # FastAPI 앱 진입점
│   ├── database.py       # DB 연결 설정
│   ├── models.py         # SQLAlchemy 모델
│   ├── schemas.py        # Pydantic 스키마
│   └── routers/
│       ├── __init__.py
│       └── todos.py      # TODO API 라우터
└── run.py                # 서버 실행 스크립트
```

---

## 주요 파일 설명

### `database.py`
- SQLAlchemy 엔진 및 세션 생성
- 환경 변수에서 `DATABASE_URL` 읽기
- `get_db()` 의존성 함수 제공

### `models.py`
- `Todo` SQLAlchemy 모델 정의
- DB 테이블과 매핑

### `schemas.py`
- Pydantic 스키마 정의
- 요청/응답 데이터 검증

### `routers/todos.py`
- TODO CRUD API 엔드포인트 구현
- GET, POST, PATCH, DELETE

### `main.py`
- FastAPI 앱 생성
- CORS 미들웨어 설정
- 라우터 등록
- 테이블 자동 생성

---

## 실행 방법

### 1. 의존성 설치
```bash
uv sync
```

### 2. 환경 변수 설정
`.env` 파일 생성 (프로젝트 루트):
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/todo_db
```

### 3. 서버 실행
```bash
cd backend
uv run python run.py
```

또는:
```bash
cd backend
uv run uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

### 4. API 문서 확인
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

---

## API 엔드포인트

- `GET /todos` - TODO 리스트 조회
- `POST /todos` - TODO 생성
- `PATCH /todos/{id}` - TODO 상태 변경
- `DELETE /todos/{id}` - TODO 삭제

---

## CORS 설정

프론트엔드(`http://localhost:5173`)에서의 요청을 허용하도록 설정되어 있습니다.

