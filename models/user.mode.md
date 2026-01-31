# User Table

Table Name: users

## Columns
- id (uuid, primary key)
- name (text, not null)
- email (text, unique)
- password (text)
- role (customer | owner | driver)
- created_at (timestamp)

## Constraints
- Email must be unique
- Role is validated using CHECK constraint
