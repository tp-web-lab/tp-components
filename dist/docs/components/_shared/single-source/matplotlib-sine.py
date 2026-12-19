"""Matplotlib and NumPy are loaded automatically from these imports."""
import numpy as np
import matplotlib.pyplot as plt


def plot(amplitude=1):
    """Draw a sine wave with the requested amplitude."""
    x = np.linspace(0, 2 * np.pi, 200)
    fig, ax = plt.subplots(figsize=(6, 3.5))
    ax.plot(x, amplitude * np.sin(x), color="#2563eb", linewidth=2)
    ax.set(
        title=f"Sine wave: amplitude {amplitude:g}",
        xlabel="Angle (radians)",
        ylabel="Displacement",
        ylim=(-3, 3),
    )
    ax.grid(alpha=0.25)
    fig.tight_layout()
    plt.show()


plot(1)
