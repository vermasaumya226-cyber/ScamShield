
# ScamShield - Database Module

## Database
SQLite

## Files
- schema.sql: Creates the database tables.
- db_connection.py: Establishes the database connection and initializes the database.
- crud.py: Contains database operations.
- test_database.py: Tests database functionality.
- scamshield.db: SQLite database file generated automatically.

## Tables

### analyses
Stores:
- Analysis ID
- Input type (SMS, Email, Job Offer, URL)
- Input text
- Prediction
- Confidence
- Explanation
- Model name
- Creation date

### feedback
Stores:
- Feedback ID
- Related analysis ID
- Actual result
- Comments
- Creation date

## CRUD Operations
- Save analysis
- Retrieve one analysis
- Retrieve analysis history
- Update analysis
- Delete analysis
- Save feedback
- Retrieve feedback
- Get dashboard statistics

## Initialize Database
Run from the project root:

python .\ScamShield-main\database\db_connection.py

## Test Database
Run from the project root:

python .\ScamShield-main\database\test_database.py
