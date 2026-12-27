
from db_connection import initialize_database
from crud import (
    save_analysis,
    get_analysis,
    get_all_analyses,
    update_analysis,
    save_feedback,
    get_feedback,
    get_statistics
)

# Initialize database
initialize_database()

# Insert a sample scam analysis
analysis_id = save_analysis(
    input_type="SMS",
    input_text="Congratulations! You won a free prize. Click here.",
    prediction="Fraud",
    confidence=0.95,
    explanation="Suspicious prize claim and unknown link.",
    model_name="Logistic Regression"
)

print("\nAnalysis saved! ID:", analysis_id)

# Retrieve the analysis
print("\nSingle Analysis:")
print(get_analysis(analysis_id))

# Retrieve all analysis records
print("\nAnalysis History:")
print(get_all_analyses())

# Update the analysis
update_analysis(
    analysis_id,
    prediction="Fraud",
    confidence=0.98,
    explanation="Updated after verification."
)

print("\nUpdated Analysis:")
print(get_analysis(analysis_id))

# Save feedback
save_feedback(
    analysis_id,
    actual_result="Fraud",
    comments="Correctly identified the suspicious message."
)

print("\nFeedback:")
print(get_feedback(analysis_id))

# Display dashboard statistics
print("\nStatistics:")
print(get_statistics())
