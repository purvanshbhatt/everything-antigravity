# Fit and Figure Pattern

Weighted straight-line fit with parameter uncertainties and a report-standard figure, using the pendulum experiment (T² against L) as the example. Adapt the column names; keep the structure.

```python
import numpy as np
import matplotlib.pyplot as plt

# raw/pendulum.csv has the columns: length_m, T2_s2, dT2_s2
d = np.genfromtxt("raw/pendulum.csv", delimiter=",", names=True)
(slope, intercept), cov = np.polyfit(d["length_m"], d["T2_s2"], 1, w=1/d["dT2_s2"], cov="unscaled")
d_slope, d_intercept = np.sqrt(np.diag(cov))

g = 4*np.pi**2 / slope            # T^2 = (4 pi^2 / g) L
d_g = g * d_slope / slope         # power rule with n = -1
print(f"g = {g:.2f} ± {d_g:.2f} m/s^2   (choose the decimals from the uncertainty)")

fig, ax = plt.subplots()
ax.errorbar(d["length_m"], d["T2_s2"], yerr=d["dT2_s2"], fmt="o", capsize=3, label="data")
xs = np.linspace(d["length_m"].min(), d["length_m"].max(), 100)
ax.plot(xs, slope*xs + intercept, label="weighted linear fit")
ax.set_xlabel("Length $L$ (m)")
ax.set_ylabel("Period squared $T^2$ (s$^2$)")
ax.legend()
fig.savefig("fig-T2-vs-L.pdf")
```

- `w` takes 1/σ, not 1/σ². Without per-point uncertainties, drop `w` and pass `cov=True`.
- For a non-linear model use `scipy.optimize.curve_fit(f, x, y, sigma=dy, absolute_sigma=True)`; the parameter uncertainties are the square roots of the covariance diagonal.
- Figures: markers for data and lines for models; error bars, or a statement that they are smaller than the markers; axis labels with quantity, symbol and unit; a self-contained caption, below a figure and above a table.
- Tables: `Quantity (unit)` in the header, uncertainty in the header or its own column, a consistent number of decimals per column.
