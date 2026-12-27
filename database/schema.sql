
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS analyses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    input_type TEXT NOT NULL
        CHECK(input_type IN ('SMS', 'Email', 'Job Offer', 'URL')),
    input_text TEXT NOT NULL,
    prediction TEXT NOT NULL,
    confidence REAL,
    explanation TEXT,
    model_name TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    analysis_id INTEGER NOT NULL,
    actual_result TEXT NOT NULL,
    comments TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (analysis_id)
        REFERENCES analyses(id)
        ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_analyses_created_at
ON analyses(created_at);

CREATE INDEX IF NOT EXISTS idx_analyses_input_type
ON analyses(input_type);
