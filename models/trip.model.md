# Trip Table

## Table Name
trips

## Columns
- id (uuid, primary key)
- customer_id (uuid, not null)
- vehicle_id (uuid, not null)
- start_date (date, not null)
- end_date (date)
- location (text, not null)
- distance_km (numeric, not null)
- passengers (integer, not null)
- tripCost (numeric, default 0)
- isCompleted (boolean, default false)
- created_at (timestamp)

## Constraints
- distance_km must be greater than 0
- passengers must be greater than 0

## Relationships
- customer_id → users(id)
- vehicle_id → vehicles(id)

## Description
This table stores trip details created by customers.
Trips calculate cost when ended and manage vehicle availability.
