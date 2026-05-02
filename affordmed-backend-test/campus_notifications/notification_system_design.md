# Stage 1

## REST APIs

GET /notifications  
GET /notifications/unread  
POST /notifications  
PATCH /notifications/:id/read  
DELETE /notifications/:id  

## Response JSON

{
 "id":"1",
 "type":"Placement",
 "message":"TCS Hiring",
 "isRead":false,
 "timestamp":"2026-04-22"
}

## Real Time Notifications

Use WebSocket / Socket.io

---

# Stage 2

## Database

Use PostgreSQL

## Tables

students(id,name,email)

notifications(
id,
student_id,
type,
message,
is_read,
created_at
)

## Why PostgreSQL

Structured data, indexing, ACID support.

---

# Stage 3

## Slow Query

SELECT * FROM notifications
WHERE studentID=1042 AND isRead=false
ORDER BY createdAt DESC;

## Fix

CREATE INDEX idx_notifications
ON notifications(studentID,isRead,createdAt DESC);

## Why

Improves filtering and sorting speed.

---

# Stage 4

## DB Overload Fix

- Redis cache
- Pagination
- Lazy loading
- WebSocket push notifications

---

# Stage 5

## Problem

Looping 50,000 users one by one is slow.

## Better Design

Use Queue (RabbitMQ / Kafka)

Notify All
→ Add jobs to queue
→ Workers send emails
→ Save DB
→ Push app notifications
→ Retry failed jobs

---

# Stage 6

Priority Inbox logic:

Placement > Result > Event

Newest notifications first.

Used sorting + top 10 extraction.