# Model Governance

Every trained model receives a version, model type, feature list, metrics report, artifact path, training timestamp, and deployment status. Metrics include precision, recall, F1, ROC-AUC, PR-AUC, confusion matrix, false positive rate, false negative rate, recall at top one percent risk, recall at top five percent risk, cost-sensitive loss estimate, and investigation workload. Deployment is blocked when recall is below the configured threshold.

Only one model should be marked deployed at a time. Rollback archives the current model and redeploys a prior approved version. Explainability outputs provide top reasons for each score. False-positive reviews and confirmed fraud feedback are retained to improve retraining datasets. Drift monitoring watches score distribution and high-risk rate changes, and produces a retraining signal when the distribution moves outside configured tolerance.
