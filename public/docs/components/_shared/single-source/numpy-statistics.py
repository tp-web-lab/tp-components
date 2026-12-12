"""NumPy is loaded automatically from the import below."""
import numpy as np


def summarize(values):
    """Return the mean, total and maximum as ordinary Python numbers."""
    data = np.asarray(values, dtype=float)
    return {
        "mean": float(np.mean(data)),
        "total": float(np.sum(data)),
        "maximum": float(np.max(data)),
    }


samples = [2, 4, 6, 8]
print(summarize(samples))
