# ML Training Guide

Historical training data must use hashed identifiers for phone numbers and any sensitive personal values. The required header is documented in the master execution file and implemented in the ML service schemas. The validation stage checks missing identifiers, timestamps, amounts, transaction status, channel, binary fraud labels, duplicate transaction IDs, chronological parseability, negative amounts, and sufficient fraud examples for supervised training.

Training begins by loading CSV or institution-approved database extracts, validating rows, building feature groups, splitting by time, training baseline and tree-based candidates, calculating fraud-oriented metrics, saving metadata, and registering the best model. Deployment requires model metadata and recall above the configured threshold. Synthetic data generation exists for engineering tests only and must not replace real financial institution historical data in production.
