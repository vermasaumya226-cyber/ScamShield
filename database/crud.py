
from db_connection import get_connection


# 1. Save an analysis result
def save_analysis(input_type, input_text, prediction,
                  confidence=None, explanation=None,
                  model_name=None):

    with get_connection() as conn:
        cursor = conn.execute("""
            INSERT INTO analyses
            (input_type, input_text, prediction,
             confidence, explanation, model_name)
            VALUES (?, ?, ?, ?, ?, ?)
        """, (
            input_type, input_text, prediction,
            confidence, explanation, model_name
        ))

        return cursor.lastrowid


# 2. Get one analysis using its ID
def get_analysis(analysis_id):

    with get_connection() as conn:
        result = conn.execute("""
            SELECT * FROM analyses
            WHERE id = ?
        """, (analysis_id,)).fetchone()

        return dict(result) if result else None


# 3. Get all analysis records
def get_all_analyses():

    with get_connection() as conn:
        results = conn.execute("""
            SELECT * FROM analyses
            ORDER BY created_at DESC
        """).fetchall()

        return [dict(row) for row in results]


# 4. Update an analysis
def update_analysis(analysis_id, prediction,
                    confidence=None, explanation=None):

    with get_connection() as conn:
        cursor = conn.execute("""
            UPDATE analyses
            SET prediction = ?,
                confidence = ?,
                explanation = ?
            WHERE id = ?
        """, (prediction, confidence, explanation, analysis_id))

        return cursor.rowcount > 0


# 5. Delete an analysis
def delete_analysis(analysis_id):

    with get_connection() as conn:
        cursor = conn.execute("""
            DELETE FROM analyses
            WHERE id = ?
        """, (analysis_id,))

        return cursor.rowcount > 0


# 6. Save user feedback
def save_feedback(analysis_id, actual_result, comments=None):

    with get_connection() as conn:
        cursor = conn.execute("""
            INSERT INTO feedback
            (analysis_id, actual_result, comments)
            VALUES (?, ?, ?)
        """, (analysis_id, actual_result, comments))

        return cursor.lastrowid


# 7. Get feedback for an analysis
def get_feedback(analysis_id):

    with get_connection() as conn:
        results = conn.execute("""
            SELECT * FROM feedback
            WHERE analysis_id = ?
        """, (analysis_id,)).fetchall()

        return [dict(row) for row in results]


# 8. Get dashboard statistics
def get_statistics():

    with get_connection() as conn:
        total = conn.execute(
            "SELECT COUNT(*) FROM analyses"
        ).fetchone()[0]

        fraudulent = conn.execute("""
            SELECT COUNT(*) FROM analyses
            WHERE prediction = 'Fraud'
        """).fetchone()[0]

        legitimate = conn.execute("""
            SELECT COUNT(*) FROM analyses
            WHERE prediction = 'Legitimate'
        """).fetchone()[0]

        return {
            "total_analyses": total,
            "fraudulent": fraudulent,
            "legitimate": legitimate
        }
