# ML Feature Guide

The ML service implements the feature groups required by the execution file. Amount features include raw amount, log amount, sender z-score, sender percentile, and relative average comparisons. Velocity features count and sum transactions across five-minute, one-hour, and twenty-four-hour windows. Behavioral features track first seen age, last transaction age, unique counterparties, channel switching, and transaction type mix changes.

Device and SIM features detect new devices, new SIMs, wallet-device count, and prior fraud exposure. Geographic features include region and district risk, location changes, impossible-travel placeholders, and distance placeholders. Network features include fraud cluster connectivity and circular transfer indicators. Transaction status features include failed attempts, reversals, chargebacks, and status pattern score. The feature list is stored with model metadata for governance and repeatable scoring.
