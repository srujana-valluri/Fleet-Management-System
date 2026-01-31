# Vehicle Table

## Table Name
vehicles

## Columns
- id (uuid, primary key)
- name (text, not null)
- registration_number (text, unique, not null)
- allowed_passengers (integer, not null)
- isAvailable (boolean, default true)
- driver_id (uuid, nullable)
- rate_per_km (numeric, not null)
- owner_id (uuid, not null)
- created_at (timestamp)

## Constraints
- registration_number must be unique
- allowed_passengers must be greater than 0
- rate_per_km must be greater than 0

## Relationships
- owner_id → users(id)
- driver_id → users(id)

## Description
This table stores vehicles added by owners.
Each vehicle can optionally have a driver assigned.
Vehicle availability is managed during trip creation and completion.
