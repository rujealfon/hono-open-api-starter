# app/services/

Business logic and database access layer. Service functions accept plain data arguments, execute Drizzle ORM queries, and return typed data or null/boolean signals. They have no knowledge of HTTP context (`c`), making them independently testable.
