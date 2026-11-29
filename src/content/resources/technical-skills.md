---
title: "Technical Skills & Educational Tutorials"
summary: "Curated tutorials for neural signal processing, scientific Python, computational modeling, and Rutgers Amarel HPC."
category: "Skills & Computing"
order: 4
icon: "neural-network"
---

This page collects educational resources — not a complete curriculum. Start with what your project needs; ask lab members what they actually use day to day.

## Electrophysiology & neural signal processing

### Core toolboxes

- [MNE-Python](https://mne.tools/) — EEG/MEG/iEEG analysis in Python; the lab's primary analysis framework
- [FieldTrip](https://www.fieldtriptoolbox.org/) — MATLAB toolbox for electrophysiology (useful for MATLAB-based collaborators)
- [Neo](https://neo.readthedocs.io/) — Python package for representing and reading electrophysiology data formats
- [Elephant](https://elephant.readthedocs.io/) — electrophysiology analysis toolkit built on Neo for spike-train analysis

### Spectral & oscillatory methods

- [FOOOF / specparam](https://fooof-tools.github.io/fooof/) — parameterizing neural power spectra to separate periodic and aperiodic components
- [ByCycle](https://bycycle-tools.github.io/bycycle/) — cycle-by-cycle analysis of neural oscillations
- [NeuroDSP](https://neurodsp-tools.github.io/neurodsp/) — digital signal processing for neural time series (filtering, burst detection, rhythm analysis)

### Spike sorting

- [SpikeInterface](https://spikeinterface.readthedocs.io/) — unified Python framework for spike sorting that wraps multiple sorters (Kilosort, MountainSort, SpykingCircus, etc.) and provides quality metrics, curation, and NWB export
- [SpikeInterface tutorials](https://github.com/SpikeInterface/spiketutorials) — official Jupyter notebook tutorials from preprocessing through curation
- [Phy](https://phy.readthedocs.io/) — manual spike sorting and curation GUI, commonly used after automated sorting

### Curated resource lists

- [Tom Donoghue's Electrophysiology & Open Science Resources](https://tomdonoghue.github.io/resources) — curated lists of electrophysiology software, open datasets, single-unit tools, DSP visualizers, and project templates

### Introductory video lectures (EEG & time-frequency analysis)

Mike X Cohen's lecture series on the biophysics and analysis of electrophysiological recordings:

1. [Origin of EEG](https://youtu.be/Bmt89hHyxuM?si=fwcztI_cjwQ4fbyD) — biophysical origin, significance, and interpretation of extracellular potentials
2. [Preprocessing basics](https://youtu.be/JMB9nZNGVyk?si=mg-VddKF-ZqNq6WH) — overview of standard preprocessing steps and artifacts
3. [Time-domain (ERP)](https://youtu.be/iFWrVzLYop0?si=jgSZk5UQguJGt9PR) — event-related potentials and time-domain averaging
4. [Rhythm-based analyses](https://youtu.be/3hk4z3yrMzk?si=stSIsMaZH9vW3Ipg) — motivations and methods for analyzing neural oscillations
5. [Interpreting time-frequency plots](https://youtu.be/s2MfmIx8wv4?si=7th8mEBbga4a0bE5) — reading and interpreting spectral power and phase across time and frequency

### Textbooks & advanced courses

- Cohen, M. X. (2014). [*Analyzing Neural Time Series Data: Theory and Practice*](https://mitpress.mit.edu/9780262019873/analyzing-neural-time-series-data/). MIT Press. — The definitive textbook on EEG/MEG/LFP time-frequency analysis; covers convolution, Fourier transforms, wavelets, connectivity, and statistics. [MATLAB code on GitHub](https://github.com/mikexcohen/AnalyzingNeuralTimeSeries); [Python translation](https://agencyenterprise.github.io/AnalyzingNeuralTimeSeries-Python/).

## Data standards & sharing

### Neurodata Without Borders (NWB) & DANDI

- [NWB Overview](https://nwb-overview.readthedocs.io/) — introduction to the NWB data standard for neurophysiology
- [PyNWB tutorials](https://pynwb.readthedocs.io/en/latest/tutorials/) — reading, writing, and exploring NWB files in Python
- [DANDI Archive](https://dandiarchive.org/) — NIH-supported archive for publishing neurophysiology datasets in NWB format
- [DANDI documentation](https://docs.dandiarchive.org/) — guides on creating Dandisets, validating NWB files, and uploading data

### Brain Imaging Data Structure (BIDS)

- [BIDS Specification](https://bids-specification.readthedocs.io/) — standard for organizing and describing neuroimaging data (MRI, MEG, EEG, iEEG)
- [BIDS-iEEG extension](https://bids-specification.readthedocs.io/en/stable/modality-specific-files/intracranial-electroencephalography.html) — specific guidance for intracranial EEG datasets

## Technical guides for skill learning

### Introductions to coding

1. [Programming with Python (Software Carpentry)](https://swcarpentry.github.io/python-novice-inflammation/) — hands-on introduction to Python built around scientific data analysis
2. [Plotting and Programming in Python (Software Carpentry)](https://swcarpentry.github.io/python-novice-gapminder/) — introductory Python 3 programming and data visualization with the Gapminder dataset
3. [Python for the Practicing Neuroscientist (Case Studies in Neural Data Analysis)](https://mark-kramer.github.io/Case-Studies-Python/01.html) — Mark Kramer & Uri Eden's interactive Python on-ramp using neural recordings
4. [Research Software Engineering with Python](https://third-bit.com/py-rse/) — from basic Git through project structure, testing, and packaging; aimed at researchers

### Introduction to Jupyter

1. [Teaching and Learning with Jupyter](https://github.com/jupyter4edu/jupyter-edu-book) — handbook and repository on using Jupyter notebooks effectively for computation and exploration

### Data visualization

- [Data Visualization (iBOTS)](https://learn.ibots-bonn.de/docs/intro_python_long/04_data_visualization/) — Matplotlib and Seaborn tutorials including raster plots and PSTHs for spike data
- [Introduction to Spike Train Data (Neural Data Science in Python)](https://neuraldatascience.io/single-unit/intro-spike-trains/) — visualizing spike trains as raster plots and PSTHs

### Introduction to statistics

1. [Statistical Thinking for the 21st Century](https://statsthinking21.github.io/statsthinking21-core-site/) — Russell Poldrack's modern textbook on statistical modeling, resampling, and reproducible inference

### Mixed-effects models for neuroscience

- [Mixed-effects models (Statistical Models in Psychology and Neuroscience)](https://psyteachr.github.io/stat-models-v2/mixed-effects.html) — R-focused tutorial on random intercepts, slopes, and crossed effects
- [Mixed models and trial-level data (Python EEG notebook)](https://eeg.neurokinetikz.com/notebooks/nb-6-2-lmm/) — practical `statsmodels` and `lme4` examples for EEG analysis
- [Linear Mixed Effects Models (statsmodels)](https://www.statsmodels.org/stable/mixed_linear.html) — official documentation for Python's `MixedLM`

### More advanced (bringing all of the above together)

1. [Neural Data Science in Python](https://neuraldatascience.io/intro.html) — Aaron Newman's comprehensive textbook integrating Python, data science workflows, and neuroscience data (single-unit, EEG, and fMRI)

## Machine learning for neuroscience

- [Neuromatch Academy](https://neuromatch.io/) — free online courses covering computational neuroscience, deep learning, and NeuroAI
- [Nilearn](https://nilearn.github.io/) — machine learning for neuroimaging; bridges fMRI data and scikit-learn
- [Machine learning in functional MRI using Nilearn (MAIN tutorial)](https://main-educational.github.io/intro_nilearn/intro.html) — hands-on introduction to decoding and connectivity
- [scikit-learn tutorials](https://scikit-learn.org/stable/tutorial/) — official tutorials covering classification, regression, and model selection

## Scientific Python, Git & reproducible workflows

### Git & version control

- [Git for Scientists](https://gitforsci.github.io/website/intro.html) — four-hour hands-on workshop covering Git and GitHub through RStudio's GUI; conceptual focus rather than command-line memorization
- [Git and GitHub (NCEAS coreR)](https://learning.nceas.ucsb.edu/2024-10-coreR/session_07.html) — R-focused Git tutorial with RStudio integration
- [Curating Research Assets: A Tutorial on the Git Version Control System](https://doi.org/10.1177/2515245918754826) — Vuorre & Curley's beginner-friendly paper-and-tutorial on Git for researchers (Advances in Methods and Practices in Psychological Science, 2018)
- [GitHub Skills](https://skills.github.com/) — interactive courses for learning Git and GitHub features

### Project organization & code quality

- [The Good Research Code Handbook](https://goodresearch.dev/index.html) — practical software engineering and project organization for research code
- [Experimentology](https://experimentology.io/) — open science approaches to experimental psychology methods, study design, and reproducible reporting
- Virtual environments (`conda` / `venv`) and dependency pinning — essential for reproducible analysis repos

## High-performance computing at Rutgers

### Amarel cluster

- [Rutgers Amarel](https://oarc.rutgers.edu/resources/amarel/) — cluster overview and getting an account
- [OARC Amarel User Guide](https://sites.google.com/rutgers.edu/amarel-training/home) — documentation on partitions, software modules, and job submission

### Slurm basics

Slurm is the job scheduler used on Amarel and most HPC clusters. Key concepts:

- **Login node**: where you SSH in; for editing files and submitting jobs only — never run heavy computation here
- **Compute node**: where jobs actually run; allocated by Slurm
- **Job script**: a Bash script with `#SBATCH` directives specifying resources

Example job script:

```bash
#!/bin/bash
#SBATCH --job-name=my_analysis
#SBATCH --nodes=1
#SBATCH --ntasks=1
#SBATCH --cpus-per-task=4
#SBATCH --mem=16GB
#SBATCH --time=4:00:00
#SBATCH --output=job_%j.out

module load python/3.10
python my_analysis.py
```

Submit with `sbatch job_script.sh`, monitor with `squeue -u $USER`, check resource usage after completion with `seff <job_id>`.

### Additional resources

- Linux / SSH basics for remote work
- Lab Slurm templates and example scripts (ask a lab member)
