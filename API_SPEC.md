# API 명세

---

## 기본 정보

- **Base URL**: `http://localhost:8000`
- **Content-Type**: `application/json`
- **API 스타일**: REST

---

## 상태 Enum

```typescript
enum TodoStatus {
  PLANNED = "planned",
  IN_PROGRESS = "in_progress",
  DONE = "done"
}
```

---

## 엔드포인트

### 1. GET /todos

TODO 리스트 조회

**요청**
```http
GET /todos HTTP/1.1
Host: localhost:8000
```

**응답 (200 OK)**
```json
{
  "todos": [
    {
      "id": 1,
      "title": "프로젝트 기획",
      "status": "planned",
      "created_at": "2024-01-15T10:30:00Z"
    },
    {
      "id": 2,
      "title": "API 설계",
      "status": "in_progress",
      "created_at": "2024-01-15T11:00:00Z"
    }
  ]
}
```

**빈 리스트 응답 (200 OK)**
```json
{
  "todos": []
}
```

---

### 2. POST /todos

새로운 TODO 생성

**요청**
```http
POST /todos HTTP/1.1
Host: localhost:8000
Content-Type: application/json

{
  "title": "프로젝트 기획"
}
```

**응답 (201 Created)**
```json
{
  "id": 1,
  "title": "프로젝트 기획",
  "status": "planned",
  "created_at": "2024-01-15T10:30:00Z"
}
```

**에러 응답 (400 Bad Request)**
```json
{
  "detail": "title은 필수입니다"
}
```

---

### 3. PATCH /todos/{id}

TODO 상태 변경

**요청**
```http
PATCH /todos/1 HTTP/1.1
Host: localhost:8000
Content-Type: application/json

{
  "status": "in_progress"
}
```

**응답 (200 OK)**
```json
{
  "id": 1,
  "title": "프로젝트 기획",
  "status": "in_progress",
  "created_at": "2024-01-15T10:30:00Z"
}
```

**에러 응답 (404 Not Found)**
```json
{
  "detail": "TODO를 찾을 수 없습니다"
}
```

**에러 응답 (400 Bad Request)**
```json
{
  "detail": "유효하지 않은 상태 값입니다"
}
```

---

### 4. DELETE /todos/{id}

TODO 삭제

**요청**
```http
DELETE /todos/1 HTTP/1.1
Host: localhost:8000
```

**응답 (204 No Content)**
(본문 없음)

**에러 응답 (404 Not Found)**
```json
{
  "detail": "TODO를 찾을 수 없습니다"
}
```

---

## 데이터 모델

### Todo

| 필드 | 타입 | 설명 | 제약 |
|------|------|------|------|
| id | integer | 고유 식별자 | PK, 자동 증가 |
| title | string | TODO 제목 | 필수, 최대 200자 |
| status | string | 상태 | enum: planned, in_progress, done |
| created_at | datetime | 생성 시각 | 자동 설정 |

---

## OpenAPI 스키마 (참고)

### Todo Schema
```yaml
Todo:
  type: object
  required:
    - id
    - title
    - status
    - created_at
  properties:
    id:
      type: integer
      example: 1
    title:
      type: string
      maxLength: 200
      example: "프로젝트 기획"
    status:
      type: string
      enum: [planned, in_progress, done]
      example: "planned"
    created_at:
      type: string
      format: date-time
      example: "2024-01-15T10:30:00Z"
```

### CreateTodoRequest Schema
```yaml
CreateTodoRequest:
  type: object
  required:
    - title
  properties:
    title:
      type: string
      maxLength: 200
      example: "프로젝트 기획"
```

### UpdateTodoRequest Schema
```yaml
UpdateTodoRequest:
  type: object
  required:
    - status
  properties:
    status:
      type: string
      enum: [planned, in_progress, done]
      example: "in_progress"
```

---

## 에러 응답 형식

모든 에러는 다음 형식을 따릅니다:

```json
{
  "detail": "에러 메시지"
}
```

**HTTP 상태 코드**
- `200 OK`: 성공
- `201 Created`: 생성 성공
- `204 No Content`: 삭제 성공
- `400 Bad Request`: 잘못된 요청
- `404 Not Found`: 리소스를 찾을 수 없음
- `500 Internal Server Error`: 서버 오류

