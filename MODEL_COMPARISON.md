# Model comparison

Neural network: scikit-learn `MLPClassifier`, 2 hidden layers of 64 neurons, ReLU, Adam optimiser (learning rate 0.001), standardised inputs, max 2000 iterations.

### Notebook split: 12 inputs, 521 test rows

| Model | Accuracy | Precision (macro) | Recall (macro) | F1 (macro) |
| --- | --- | --- | --- | --- |
| Random Forest | 97.3% | 97.4% | 97.3% | 97.3% |
| XGBoost | 95.6% | 95.8% | 95.6% | 95.5% |
| Gradient Boosting | 95.0% | 95.3% | 95.0% | 95.0% |
| Decision Tree | 95.2% | 95.4% | 95.2% | 95.2% |
| Naive Bayes | 94.4% | 94.9% | 94.5% | 94.4% |
| Neural network (MLP 64-64) | 91.7% | 92.0% | 91.8% | 91.7% |
| Logistic Regression | 89.8% | 90.0% | 89.8% | 89.6% |
| SVM (RBF) | 85.4% | 86.5% | 85.4% | 85.6% |
| KNN (k=5) | 60.8% | 62.7% | 60.9% | 60.0% |
| AdaBoost | 11.9% | 5.8% | 11.9% | 3.9% |

### App: 7 soil inputs, 5-fold CV

| Model | Accuracy | Precision (macro) | Recall (macro) | F1 (macro) |
| --- | --- | --- | --- | --- |
| Random Forest | 96.7% | 96.9% | 96.7% | 96.7% |
| XGBoost | 96.2% | 96.5% | 96.2% | 96.2% |
| Gradient Boosting | 95.9% | 96.1% | 95.9% | 95.9% |
| Decision Tree | 95.2% | 95.4% | 95.2% | 95.2% |
| Naive Bayes | 94.2% | 94.6% | 94.2% | 94.2% |
| Neural network (MLP 64-64) | 94.3% | 94.7% | 94.3% | 94.2% |
| Logistic Regression | 91.2% | 91.4% | 91.2% | 91.0% |
| SVM (RBF) | 93.6% | 94.1% | 93.6% | 93.5% |
| KNN (k=5) | 90.9% | 91.5% | 90.9% | 90.8% |
| AdaBoost | 10.9% | 2.1% | 10.9% | 3.0% |

## Confidence calibration (Random Forest, 7 inputs)

Temperature scaling with T = 0.484. Nested 5-fold CV, seed 42:

| | Before | After |
| --- | --- | --- |
| Accuracy | 96.7% | 96.7% |
| Mean confidence | 90.9% | 97.0% |
| Calibration error (ECE) | 5.9% | 0.6% |

Applied only when all inputs are inside the training range, and shown capped at 99%. None of this is field accuracy.
