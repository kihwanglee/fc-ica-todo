# DB 설계

---

## 데이터베이스

- **DBMS**: PostgreSQL
- **테이블 수**: 1개 (`todos`)

---

## ERD (텍스트 기반)

```
┌─────────────────────┐
│      todos          │
├─────────────────────┤
│ id (PK)             │ INTEGER, SERIAL
│ title               │ VARCHAR(200), NOT NULL
│ status              │ VARCHAR(20), NOT NULL
│ created_at          │ TIMESTAMP, NOT NULL
└─────────────────────┘
```

**관계**: 없음 (단일 테이블)

---

## 테이블 스키마

### todos

| 컬럼명 | 타입 | 제약 | 설명 |
|--------|------|------|------|
| id | INTEGER | PRIMARY KEY, AUTO INCREMENT | 고유 식별자 |
| title | VARCHAR(200) | NOT NULL | TODO 제목 |
| status | VARCHAR(20) | NOT NULL | 상태 (planned, in_progress, done) |
| created_at | TIMESTAMP | NOT NULL, DEFAULT NOW() | 생성 시각 |

**인덱스**: `id` (PK 자동 인덱스)

---

## SQLAlchemy 2.0 모델 코드

```python
from datetime import datetime
from sqlalchemy import String, Integer, DateTime, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    pass


class Todo(Base):
    __tablename__ = "todos"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    status: Mapped[str] = mapped_column(String(20), nullable=False, default="planned")
    created_at: Mapped[datetime] = mapped_column(
        DateTime, nullable=False, server_default=func.now()
    )
```

---

## DDL (CREATE TABLE)

```sql
CREATE TABLE todos (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'planned',
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

---

## 상태 값 제약

- `status`는 다음 값만 허용:
  - `planned`
  - `in_progress`
  - `done`

**구현 방법**: 
- 애플리케이션 레벨에서 검증 (CHECK 제약 또는 Enum 사용 가능하나, 단순화를 위해 애플리케이션 레벨 검증)

---

## 마이그레이션

- SQLAlchemy Alembic 사용 가능하나, MVP에서는 직접 DDL 실행 또는 코드에서 `Base.metadata.create_all()` 사용

