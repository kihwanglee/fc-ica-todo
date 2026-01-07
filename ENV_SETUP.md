# 실행 환경 구성

---

## Docker Compose 설정

### `docker-compose.yml`
- PostgreSQL 16 Alpine 이미지 사용
- 포트: 5432
- 데이터 볼륨: `postgres_data` (영구 저장)
- Health check 포함

### 실행 명령어
```bash
# PostgreSQL 시작
docker-compose up -d

# PostgreSQL 중지 (데이터 유지)
docker-compose down

# PostgreSQL 중지 및 데이터 삭제
docker-compose down -v
```

---

## 환경 변수 설정

### `.env` 파일 생성 (프로젝트 루트)

`.env.example` 내용:
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/todo_db
```

프로젝트 루트에 `.env` 파일을 생성하고 위 내용을 복사하세요.

**주의**: `.env` 파일은 `.gitignore`에 포함되어 있어 Git에 커밋되지 않습니다.

---

## 데이터 볼륨

- `postgres_data` 볼륨은 Docker가 관리합니다
- `docker-compose down` 후에도 데이터가 유지됩니다
- 데이터를 완전히 삭제하려면 `docker-compose down -v` 실행

---

## 데이터베이스 연결 확인

```bash
# PostgreSQL 컨테이너 접속
docker exec -it todo_postgres psql -U postgres -d todo_db

# 테이블 확인
\dt

# 종료
\q
```

