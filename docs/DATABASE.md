# Database design

```mermaid
erDiagram
  users ||--o{ complaints : submits
  categories |o--o{ complaints : classifies
  complaints ||--o{ complaint_updates : has
  users ||--o{ complaint_updates : makes
```

| Table | Purpose |
|---|---|
| users | Students and administrators |
| categories | The seven categories and their departments |
| complaints | One row per complaint |
| complaint_updates | History of submissions, status changes, remarks and routing corrections |

The schema is managed in `database/schema.sql`. Sequelize models in
`backend/src/models/` map to these existing tables without syncing or altering
the schema at application startup. `Complaint`, `User`, `Category`, and
`ComplaintUpdate` relationships mirror the foreign keys below.

Columns added beyond the minimum:

- `users.token_version`: invalidates sessions on logout and password change
- `complaints.reference_no`: unique public ID
- `complaints.suggested_category_id`: keeps the engine's original suggestion after a correction
- `complaints.assigned_department`: set only when an admin overrides the category's department
- `complaints.matched_keywords`, `explanation`: why the suggestion was made

A `NULL` category means Manual Review. See `database/schema.sql` for keys and indexes.
