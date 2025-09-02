
# Online Voting Backend (Spring Boot + PostgreSQL)

## Details
- Java 21
- Spring Boot 3.5.5
- PostgreSQL JDBC driver 42.7.7
- Lombok 1.18.38
- JJWT 0.13.0

## Run
1. Edit `src/main/resources/application.properties` and set:
   - `spring.datasource.url`
   - `spring.datasource.username`
   - `spring.datasource.password`
   - `app.jwt.secret` (set a strong secret)

2. Build and run:
   ```bash
   mvn clean package
   mvn spring-boot:run
   ```

## API (matches frontend)
- `POST /api/auth/register` -> register (body: name,email,password)
- `POST /api/auth/login` -> login (body: email,password) returns `{ token, user }`
- `GET /api/candidates`
- `POST /api/candidates`
- `GET /api/candidates/{id}`
- `DELETE /api/candidates/{id}`
- `POST /api/votes` -> body `{ candidateId }` (needs Authorization: Bearer <token>)
- `GET /api/results`
