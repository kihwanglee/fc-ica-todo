# 시스템 아키텍처 문서

---

## 1. 전체 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────────────┐
│                         사용자 (브라우저)                          │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP/HTTPS
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                    프론트엔드 레이어                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  React + Vite + TypeScript                               │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │   │
│  │  │   App.tsx    │  │  Components  │  │  React Query │  │   │
│  │  │              │  │              │  │              │  │   │
│  │  │ - Container  │  │ - TodoForm  │  │ - useQuery   │  │   │
│  │  │ - Layout     │  │ - TodoList  │  │ - useMutation│  │   │
│  │  │              │  │ - TodoItem  │  │              │  │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │   │
│  │                                                          │   │
│  │  ┌──────────────┐  ┌──────────────┐                    │   │
│  │  │  API Client  │  │    Types     │                    │   │
│  │  │  (todos.ts)  │  │   (todo.ts)  │                    │   │
│  │  │              │  │              │                    │   │
│  │  │ - axios      │  │ - Todo       │                    │   │
│  │  │ - baseURL    │  │ - TodoStatus│                    │   │
│  │  └──────────────┘  └──────────────┘                    │   │
│  └──────────────────────────────────────────────────────────┘   │
│  Port: 5173 (Vite Dev Server)                                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ REST API (JSON)
                             │ http://localhost:8000
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                    백엔드 레이어                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  FastAPI                                                 │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │   │
│  │  │   main.py    │  │   Routers    │  │   Schemas    │ │   │
│  │  │              │  │              │  │              │ │   │
│  │  │ - FastAPI    │  │ - todos.py   │  │ - Pydantic   │ │   │
│  │  │ - CORS       │  │ - CRUD       │  │ - Validation │ │   │
│  │  │ - Middleware │  │ - Endpoints  │  │              │ │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘ │   │
│  │                                                          │   │
│  │  ┌──────────────┐  ┌──────────────┐                    │   │
│  │  │  Database    │  │   Models     │                    │   │
│  │  │  (database.py)│  │  (models.py) │                    │   │
│  │  │              │  │              │                    │   │
│  │  │ - Engine     │  │ - SQLAlchemy │                    │   │
│  │  │ - Session    │  │ - ORM        │                    │   │
│  │  └──────────────┘  └──────────────┘                    │   │
│  └──────────────────────────────────────────────────────────┘   │
│  Port: 8000 (Uvicorn)                                            │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ SQL (PostgreSQL Protocol)
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                    데이터베이스 레이어                             │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  PostgreSQL 16 (Docker Container)                        │   │
│  │                                                           │   │
│  │  ┌─────────────────────────────────────────────────────┐ │   │
│  │  │              todos 테이블                            │ │   │
│  │  │  ┌─────────┬──────────┬──────────┬──────────────┐ │ │   │
│  │  │  │ id (PK) │  title   │  status  │ created_at   │ │ │   │
│  │  │  ├─────────┼──────────┼──────────┼──────────────┤ │ │   │
│  │  │  │ INTEGER │ VARCHAR  │ VARCHAR  │ TIMESTAMP    │ │ │   │
│  │  │  │ SERIAL  │ (200)    │ (20)     │              │ │ │   │
│  │  │  └─────────┴──────────┴──────────┴──────────────┘ │ │   │
│  │  └─────────────────────────────────────────────────────┘ │   │
│  │                                                           │   │
│  │  Volume: postgres_data (영구 저장)                        │   │
│  └──────────────────────────────────────────────────────────┘   │
│  Port: 5432                                                      │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. 레이어별 상세 설명

### 2.1 프론트엔드 레이어

#### 기술 스택
- **React 19**: UI 라이브러리
- **TypeScript**: 타입 안정성
- **Vite**: 빌드 도구 및 개발 서버
- **MUI (Material UI)**: UI 컴포넌트 라이브러리
- **React Query**: 서버 상태 관리 및 데이터 페칭
- **Axios**: HTTP 클라이언트

#### 컴포넌트 구조
```
App (최상위)
├── QueryClientProvider (React Query 컨텍스트)
└── Container (MUI 레이아웃)
    ├── Typography (제목)
    ├── TodoInputForm (입력 폼)
    │   ├── TextField (제목 입력)
    │   └── Button (추가 버튼)
    └── TodoList (리스트)
        ├── Loading State (CircularProgress)
        ├── Error State (Alert)
        ├── Empty State (Typography)
        └── TodoItem[] (반복)
            ├── Card (MUI)
            ├── Typography (제목 표시)
            ├── Select (상태 선택)
            └── IconButton (삭제)
```

#### 데이터 흐름 (프론트엔드)
```
사용자 액션
    ↓
React 컴포넌트 이벤트 핸들러
    ↓
React Query Mutation/Query
    ↓
API Client (axios)
    ↓
HTTP 요청 → 백엔드
```

---

### 2.2 백엔드 레이어

#### 기술 스택
- **FastAPI**: 웹 프레임워크
- **SQLAlchemy 2.0**: ORM
- **Pydantic**: 데이터 검증 및 직렬화
- **Uvicorn**: ASGI 서버
- **psycopg2**: PostgreSQL 드라이버

#### 아키텍처 패턴
- **RESTful API**: 리소스 기반 엔드포인트 설계
- **Dependency Injection**: FastAPI의 Depends를 통한 DB 세션 주입
- **Repository Pattern**: 라우터에서 직접 모델 접근 (단순화)

#### API 엔드포인트 구조
```
GET    /todos          → TodoListResponse
POST   /todos          → TodoResponse (201)
PATCH  /todos/{id}     → TodoResponse
DELETE /todos/{id}     → 204 No Content
```

#### 요청 처리 흐름
```
HTTP 요청 수신
    ↓
FastAPI 라우터 (routers/todos.py)
    ↓
Pydantic 스키마 검증 (schemas.py)
    ↓
DB 세션 획득 (database.py)
    ↓
SQLAlchemy ORM 작업 (models.py)
    ↓
SQL 쿼리 실행 → PostgreSQL
    ↓
응답 직렬화 및 반환
```

---

### 2.3 데이터베이스 레이어

#### 기술 스택
- **PostgreSQL 16**: 관계형 데이터베이스
- **Docker**: 컨테이너화

#### 데이터 모델
- **단일 테이블**: `todos`
- **제약 조건**:
  - `id`: PRIMARY KEY, AUTO INCREMENT
  - `title`: NOT NULL, 최대 200자
  - `status`: NOT NULL, 기본값 'planned'
  - `created_at`: NOT NULL, 자동 타임스탬프

#### 영속성
- Docker 볼륨 (`postgres_data`)을 통한 데이터 영구 저장
- 컨테이너 재시작 후에도 데이터 유지

---

## 3. 데이터 흐름 다이어그램

### 3.1 TODO 생성 흐름

```
[사용자] 입력 필드에 "프로젝트 기획" 입력
    ↓
[TodoInputForm] handleSubmit 호출
    ↓
[React Query] useMutation → createTodo
    ↓
[API Client] POST /todos { title: "프로젝트 기획" }
    ↓
[FastAPI] routers/todos.py → create_todo()
    ↓
[Pydantic] TodoCreate 스키마 검증
    ↓
[SQLAlchemy] models.Todo 생성 및 DB 저장
    ↓
[PostgreSQL] INSERT INTO todos ...
    ↓
[FastAPI] TodoResponse 반환
    ↓
[React Query] 캐시 무효화 → 리스트 재조회
    ↓
[TodoList] 새로운 TODO 표시
```

### 3.2 TODO 상태 변경 흐름

```
[사용자] 드롭다운에서 "in_progress" 선택
    ↓
[TodoItem] handleStatusChange 호출
    ↓
[React Query] useMutation → updateTodo
    ↓
[API Client] PATCH /todos/1 { status: "in_progress" }
    ↓
[FastAPI] routers/todos.py → update_todo()
    ↓
[SQLAlchemy] 기존 TODO 조회 및 상태 업데이트
    ↓
[PostgreSQL] UPDATE todos SET status = 'in_progress' WHERE id = 1
    ↓
[FastAPI] 업데이트된 TodoResponse 반환
    ↓
[React Query] 캐시 무효화 → 리스트 재조회
    ↓
[TodoList] 업데이트된 상태 표시
```

### 3.3 TODO 삭제 흐름

```
[사용자] 삭제 아이콘 클릭
    ↓
[TodoItem] handleDelete 호출
    ↓
[React Query] useMutation → deleteTodo
    ↓
[API Client] DELETE /todos/1
    ↓
[FastAPI] routers/todos.py → delete_todo()
    ↓
[SQLAlchemy] TODO 조회 및 삭제
    ↓
[PostgreSQL] DELETE FROM todos WHERE id = 1
    ↓
[FastAPI] 204 No Content 반환
    ↓
[React Query] 캐시 무효화 → 리스트 재조회
    ↓
[TodoList] 삭제된 항목 제거
```

---

## 4. 기술 스택 상세

### 4.1 프론트엔드 기술 스택

| 기술 | 버전 | 용도 |
|------|------|------|
| React | 19.2.0 | UI 라이브러리 |
| TypeScript | 5.9.3 | 타입 안정성 |
| Vite | 7.2.4 | 빌드 도구 |
| MUI | 5.15.0 | UI 컴포넌트 |
| React Query | 5.17.0 | 서버 상태 관리 |
| Axios | 1.6.5 | HTTP 클라이언트 |

### 4.2 백엔드 기술 스택

| 기술 | 버전 | 용도 |
|------|------|------|
| FastAPI | 0.104.0+ | 웹 프레임워크 |
| SQLAlchemy | 2.0.0+ | ORM |
| Pydantic | (FastAPI 포함) | 데이터 검증 |
| Uvicorn | 0.24.0+ | ASGI 서버 |
| psycopg2-binary | 2.9.9+ | PostgreSQL 드라이버 |
| python-dotenv | 1.0.0+ | 환경 변수 관리 |

### 4.3 인프라 기술 스택

| 기술 | 버전 | 용도 |
|------|------|------|
| PostgreSQL | 16-alpine | 데이터베이스 |
| Docker | - | 컨테이너화 |
| Docker Compose | - | 멀티 컨테이너 오케스트레이션 |

---

## 5. 통신 프로토콜 및 포트

### 5.1 네트워크 포트

```
┌─────────────────────────────────────────┐
│  사용자 브라우저                          │
│  http://localhost:5173                   │
└──────────────┬──────────────────────────┘
               │ HTTP 요청
               │
┌──────────────▼──────────────────────────┐
│  프론트엔드 (Vite Dev Server)            │
│  Port: 5173                              │
└──────────────┬──────────────────────────┘
               │ REST API (JSON)
               │ http://localhost:8000
               │
┌──────────────▼──────────────────────────┐
│  백엔드 (FastAPI/Uvicorn)                │
│  Port: 8000                              │
└──────────────┬──────────────────────────┘
               │ PostgreSQL Protocol
               │ localhost:5432
               │
┌──────────────▼──────────────────────────┐
│  데이터베이스 (PostgreSQL)                │
│  Port: 5432                              │
└─────────────────────────────────────────┘
```

### 5.2 API 통신 형식

**요청 형식**:
```http
POST /todos HTTP/1.1
Host: localhost:8000
Content-Type: application/json

{
  "title": "프로젝트 기획"
}
```

**응답 형식**:
```http
HTTP/1.1 201 Created
Content-Type: application/json

{
  "id": 1,
  "title": "프로젝트 기획",
  "status": "planned",
  "created_at": "2024-01-15T10:30:00Z"
}
```

---

## 6. 보안 및 CORS 설정

### 6.1 CORS (Cross-Origin Resource Sharing)

백엔드에서 프론트엔드 요청을 허용하도록 설정:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite 기본 포트
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### 6.2 데이터 검증

- **프론트엔드**: TypeScript 타입 체크
- **백엔드**: Pydantic 스키마 검증
- **데이터베이스**: NOT NULL 제약, 길이 제한

---

## 7. 상태 관리 전략

### 7.1 프론트엔드 상태 관리

**서버 상태**:
- React Query로 관리
- 자동 캐싱 및 갱신
- Optimistic updates 없음 (단순화)

**로컬 상태**:
- `useState`로 입력 필드 값 관리
- 컴포넌트 레벨 상태

### 7.2 백엔드 상태 관리

- **Stateless**: 각 요청은 독립적으로 처리
- **세션 관리**: SQLAlchemy 세션을 요청마다 생성/종료
- **트랜잭션**: 각 요청은 자동 커밋

---

## 8. 에러 처리

### 8.1 프론트엔드 에러 처리

- **로딩 상태**: `CircularProgress` 표시
- **에러 상태**: `Alert` 컴포넌트로 에러 메시지 표시
- **빈 상태**: 사용자 친화적 메시지 표시

### 8.2 백엔드 에러 처리

- **404 Not Found**: 리소스를 찾을 수 없을 때
- **400 Bad Request**: 잘못된 요청 데이터
- **500 Internal Server Error**: 서버 내부 오류

**에러 응답 형식**:
```json
{
  "detail": "에러 메시지"
}
```

---

## 9. 확장성 고려사항

### 9.1 현재 제약사항

- 단일 사용자만 지원
- 인증/인가 없음
- 단일 서버 인스턴스
- 단일 데이터베이스 인스턴스

### 9.2 향후 확장 가능성

**수평 확장**:
- 프론트엔드: 정적 파일 호스팅 (CDN)
- 백엔드: 로드 밸런서 + 여러 인스턴스
- 데이터베이스: 읽기 전용 복제본

**기능 확장**:
- 사용자 인증 (JWT, OAuth)
- 다중 사용자 지원
- 실시간 업데이트 (WebSocket)
- 파일 첨부
- 검색 및 필터링

---

## 10. 배포 아키텍처 (참고)

현재는 로컬 개발 환경이지만, 향후 배포 시 고려할 아키텍처:

```
┌─────────────────────────────────────────┐
│  CDN (정적 파일)                          │
│  - React 빌드 산출물                      │
└─────────────────────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│  로드 밸런서                             │
└──────────────┬──────────────────────────┘
               │
    ┌──────────┴──────────┐
    │                     │
┌───▼────┐          ┌─────▼───┐
│ API 1  │          │ API 2   │
│ (FastAPI)│          │ (FastAPI)│
└───┬────┘          └─────┬───┘
    │                     │
    └──────────┬──────────┘
               │
┌──────────────▼──────────────────────────┐
│  PostgreSQL (Primary + Replicas)        │
└─────────────────────────────────────────┘
```

---

## 11. 성능 최적화

### 11.1 현재 구현

- React Query 캐싱으로 불필요한 요청 감소
- SQLAlchemy 세션 풀링
- 인덱스: Primary Key 자동 인덱스

### 11.2 향후 최적화 가능성

- 데이터베이스 인덱스 추가 (status, created_at)
- 페이지네이션 (대량 데이터 처리)
- 쿼리 최적화 (N+1 문제 방지)
- 프론트엔드 코드 스플리팅
- 이미지 최적화 (필요 시)

---

## 12. 모니터링 및 로깅

### 12.1 현재 상태

- 개발 환경: 기본 콘솔 로그
- 프로덕션 준비: 로깅 시스템 미구현

### 12.2 향후 추가 가능성

- 구조화된 로깅 (JSON 형식)
- 에러 추적 (Sentry 등)
- 성능 모니터링 (APM)
- 메트릭 수집 (Prometheus)

---

이 문서는 TODO 웹앱의 시스템 아키텍처를 전체적으로 설명합니다. 각 레이어의 역할, 데이터 흐름, 기술 스택을 명확히 이해할 수 있도록 구성되었습니다.

