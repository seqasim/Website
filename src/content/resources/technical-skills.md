---
title: "Technical Skills & Educational Tutorials"
summary: "Curated tutorials, toolboxes, and video lectures for neural signal processing, computational modeling, and reproducible research."
category: "Skills & Computing"
order: 4
icon: "neural-network"
---

This page collects educational resources — not a complete curriculum. Start with what your project needs; ask lab members what they actually use day to day.

Skills are tagged by which [research themes](/research/) they primarily support:
- **[iEEG]** — [Human Intracranial Electrophysiology](/research/human-intracranial-electrophysiology/)
- **[Single-unit/Oscillations]** — [Human Single-Neuron Recordings and Neural Oscillations](/research/human-single-neuron-recordings/)
- **[Emotional Memory]** — [The Neuroscience of Emotional Memory](/research/emotional-memory/)
- **[RL/Reward]** — [Reward, Reinforcement Learning and Episodic Memory](/research/reward-and-episodic-memory/)
- **[Comp Psych]** — [Human Neurotechnology for Computational Psychiatry](/research/computational-psychiatry/)
- **[General]** — Applies broadly across all themes

---

## Electrophysiology & Neural Signal Processing
**[iEEG]** | **[Single-unit/Oscillations]**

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
**[Single-unit/Oscillations]**

- [SpikeInterface](https://spikeinterface.readthedocs.io/) — unified Python framework for spike sorting that wraps multiple sorters (Kilosort, MountainSort, SpykingCircus, etc.) and provides quality metrics, curation, and NWB export
- [SpikeInterface tutorials](https://github.com/SpikeInterface/spiketutorials) — official Jupyter notebook tutorials from preprocessing through curation
- [Phy](https://phy.readthedocs.io/) — manual spike sorting and curation GUI, commonly used after automated sorting

### Curated resource lists

- [Tom Donoghue's Electrophysiology & Open Science Resources](https://tomdonoghue.github.io/resources) — curated lists of electrophysiology software, open datasets, single-unit tools, DSP visualizers, and project templates

### Textbooks

- Cohen, M. X. (2014). [*Analyzing Neural Time Series Data: Theory and Practice*](https://mitpress.mit.edu/9780262019873/analyzing-neural-time-series-data/). MIT Press. — The definitive textbook on EEG/MEG/LFP time-frequency analysis; covers convolution, Fourier transforms, wavelets, connectivity, and statistics. [MATLAB code on GitHub](https://github.com/mikexcohen/AnalyzingNeuralTimeSeries); [Python translation](https://agencyenterprise.github.io/AnalyzingNeuralTimeSeries-Python/).

### Video tutorials: EEG & iEEG preprocessing

Mike X Cohen's lecture series on the biophysics and analysis of electrophysiological recordings:

1. [Origin of EEG](https://youtu.be/Bmt89hHyxuM) (Mike X Cohen, ~12 min) — biophysical origin, significance, and interpretation of extracellular potentials
2. [Preprocessing basics](https://youtu.be/JMB9nZNGVyk) (Mike X Cohen, ~10 min) — overview of standard preprocessing steps and artifacts
3. [Time-domain (ERP)](https://youtu.be/iFWrVzLYop0) (Mike X Cohen, ~11 min) — event-related potentials and time-domain averaging
4. [Rhythm-based analyses](https://youtu.be/3hk4z3yrMzk) (Mike X Cohen, ~9 min) — motivations and methods for analyzing neural oscillations
5. [Interpreting time-frequency plots](https://youtu.be/s2MfmIx8wv4) (Mike X Cohen, ~15 min) — reading and interpreting spectral power and phase across time and frequency

### Video tutorials: iEEG-specific preprocessing

- [Processing intracranial data with MNE-Python](https://youtu.be/rP29hCxq-rs) (Liberty Hamilton, NeuroHackademy 2022, ~1 hr) — loading, preprocessing, and visualizing sEEG/ECoG data in MNE-Python
- [Introduction to FieldTrip](https://youtu.be/eUVL_twWNdk) (Robert Oostenveld, ~1 hr) — introduction to EEG/MEG analysis and the FieldTrip toolbox
- [FieldTrip ECoG/sEEG bootcamp materials](https://www.fieldtriptoolbox.org/workshop/davis2019/) — UC Davis 2019 workshop with lecture recordings on anatomical reconstruction, time-frequency analysis, and connectivity for iEEG
- [WIRED 2024 MNE-Python iEEG tutorials](https://github.com/maansidesai/WIRED-2024-Paris) — Jupyter notebooks covering iEEG preprocessing, epoching, and electrode visualization
- [MNE-Python sEEG tutorial (Hamilton Lab)](https://github.com/HamiltonLabUT/MNE-tutorial-sEEG) — WIRED 2024 workshop notebooks on sEEG preprocessing, epoching, and evoked responses using BIDS-formatted OpenNeuro datasets (ds004993, ds003688); includes slides
- [Analysis of human ECoG and sEEG recordings (FieldTrip)](https://www.fieldtriptoolbox.org/tutorial/intracranial/human_ecog/) — Official FieldTrip tutorial covering the full iEEG pipeline: anatomical processing, electrode localization (CT-MRI coregistration, atlas labeling), preprocessing, re-referencing, and high-gamma analysis with cortical surface visualization (Stolk et al., 2018, Nature Protocols)

### Video tutorials: MNE-Python

- [MNE-Python Tutorial for EEG and MEG](https://youtu.be/sttf-Rgfl1Q) (MNE-Python, ~1.5 hr) — comprehensive walkthrough of MNE-Python workflows
- [MNE Tutorial in Python](https://youtu.be/lEUmgSFQaAY) (Armin Abdollahi, ~40 min) — loading data, visualization, filtering, PSD, and ICA artifact removal
- [Working with MNE-Python and EEG-BIDS](https://school-brainhack.github.io/modules/mne_python/) (Brainhack Toronto) — tutorial with 1.5 hr video covering MNE-BIDS workflows

### Video tutorials: Time-frequency analysis & wavelets

Mike X Cohen's deep-dive lectures on spectral methods:

1. [But what is the Fourier Transform?](https://youtu.be/spUNpyF58BY) (3Blue1Brown, ~20 min) — visual introduction to the Fourier transform
2. [Wavelet Transforms](https://youtu.be/eUFf5eFpdLg) (Arnold Delorme, ~20 min) — time-frequency analysis using wavelets
3. [Morlet wavelets in time and in frequency](https://youtu.be/7ahrcB5HL0k) (Mike X Cohen, ~18 min) — understanding wavelet structure
4. [Convolution as spectral multiplication](https://youtu.be/hj7j4Q8T3Ck) (Mike X Cohen, ~20 min) — why wavelet convolution works for time-frequency analysis
5. [Parameters of Morlet wavelet (time-frequency trade-off)](https://youtu.be/LMqTM7EYlqY) (Mike X Cohen, ~15 min) — choosing wavelet parameters

### Video tutorials: Phase analysis & phase-locking

- [Inter-Trial Coherence (ITC) / Phase Locking Factor](https://youtu.be/rh_ZVt-VCoY) (Mike X Cohen, ~15 min) — measuring phase consistency across trials
- [EEG synchronization workshop](https://mikexcohen.substack.com/p/eeg-synchronization-workshop-part1) (Mike X Cohen, 2025) — comprehensive workshop on phase synchronization, Laplacian filtering, and connectivity; includes theory videos and MATLAB code

### Video tutorials: Cross-frequency coupling

- [Cross-Frequency Coupling tutorial](https://mark-kramer.github.io/Case-Studies-Python/07.html) (Mark Kramer & Uri Eden) — Python-based tutorial with embedded video lectures on phase-amplitude coupling, including filtering, Hilbert transform, and modulation index

### Video tutorials: Hippocampal phase precession & theta coding
**[Single-unit/Oscillations]**

- [MIT 9.11 The Human Brain playlist](https://www.youtube.com/playlist?list=PLyGKBDfnk-iAQx4Kw9JeVqspbg77sfAK0) — Nancy Kanwisher's MIT course including "Hippocampus and Place Cells" covering theta oscillations and spatial coding

### Video tutorials: Spike sorting

- [State-of-the-Art Spike Sorting with SpikeInterface](https://world-wide.org/seminar/state-art-spike-sorting-78f57yyq) (Samuel Garcia & Alessio Buccino, Cambridge NeuroTech, ~2 hr) — 2023 webinar covering SpikeInterface pipeline from preprocessing to NWB export

---

## Reinforcement Learning & Computational Modeling
**[RL/Reward]** | **[Comp Psych]**

### Textbooks

- Sutton, R. S., & Barto, A. G. (2018). [*Reinforcement Learning: An Introduction*](http://incompleteideas.net/book/the-book-2nd.html) (2nd ed.). MIT Press. — The standard textbook; free online.
- Dayan, P., & Abbott, L. F. (2001). *Theoretical Neuroscience*. MIT Press.
- Wilson, R. C., & Collins, A. G. E. (2019). [Ten simple rules for the computational modeling of behavioral data](https://doi.org/10.7554/eLife.49547). *eLife*. — Essential guide to fitting RL models to behavior.

### Video tutorials: Reinforcement learning fundamentals

1. [Reinforcement Learning in Humans and Other Animals](https://videolectures.net/icml09_niv_tnorl/) (Yael Niv, ICML 2009, ~2 hr) — dopamine, TD learning, actor-critic, model-based vs model-free RL; [slides](https://www.princeton.edu/~yael/ICMLTutorial.pdf)
2. [Reinforcement Learning in Humans and Other Animals](https://videolectures.net/videos/nips2010_daw_rlh) (Nathaniel Daw, NIPS 2010, ~2 hr) — fitting RL models to trial-by-trial behavioral data using Bayesian inference
3. [Automated Discovery of Interpretable Cognitive Models](https://youtu.be/6iEVlUTy-IE) (Nathaniel Daw, MIT Quest, ~1 hr) — using AI to discover RL models for human/animal learning

### Video tutorials: RL model fitting to behavior

- [Introduction to cognitive modeling & Rescorla-Wagner model](https://youtu.be/tXFKYWx6c3k) (BayesCog, ~1 hr) — Bayesian approach to fitting learning models
- [Reinforcement Learning Tutorial 1](https://youtu.be/YoNbc9M92YY) (Neuromatch Academy) — connecting RL to neurobiology and dopamine
- [Model Fitting Workshop slides](https://ccnp.princeton.edu/wp-content/uploads/sites/357/2022/02/ModelFittingCCNPpart1.pdf) (Princeton CCNP) — practical guide to parameter estimation and model comparison

### Computational psychiatry courses
**[Comp Psych]**

- [Zurich Computational Psychiatry Course](https://www.translationalneuromodeling.org/cpcourse/) — annual course with lecture slides, code, and video recordings available
- [CPC Zurich 2022 video lectures](https://video.ethz.ch/lectures/d-itet/2022/autumn/227-0971-00L.html) (ETH Zürich) — full course covering Bayesian modeling, RL, DDMs, DCMs, and clinical applications
- [CPC course materials on GitHub](https://github.com/computational-psychiatry-course) — repositories with tutorials and example code

---

## Brain Stimulation & Neuromodulation
**[iEEG]** | **[Comp Psych]**

### Overview

Deep brain stimulation (DBS) and responsive neurostimulation (RNS) are increasingly important for treating neurological and psychiatric disorders, and for neuroscience research on causal mechanisms.

### Video tutorials: Brain stimulation basics

1. [Deep Brain Stimulation: How It Works](https://youtu.be/kaThzeghWnM) (SciShow, ~5 min) — accessible introduction to DBS components, targets, and clinical applications
2. [Clinical Applications of Neurotechnology](https://youtu.be/OmwgQUC69mc) (UC Berkeley Neurotech, ~1 hr) — DBS, responsive neurostimulation, and EEG-based BCIs
3. [Responsive Neurostimulation for Epilepsy](https://youtu.be/LhIJAi3N2ns) (UPMC, ~5 min) — how RNS detects and stops seizures in real time

### Video tutorials: Closed-loop stimulation

- [Open-Loop vs. Closed-Loop Brain Stimulation](https://youtu.be/y5fghd-UxEI) (g.tec, ~53 min) — hardware setup for real-time biomarker extraction and closed-loop neuromodulation
- [Using Neuron Spiking Activity to Trigger Closed-Loop Stimuli](https://youtu.be/rEXsyK_djjI) (JoVE, ~2 min preview) — protocol for spike-triggered closed-loop experiments

---

## Machine Learning & Statistics
**[General]** | **[Comp Psych]**

### Core resources

- [Neuromatch Academy](https://neuromatch.io/) — free online courses covering computational neuroscience, deep learning, and NeuroAI
- [Nilearn](https://nilearn.github.io/) — machine learning for neuroimaging; bridges fMRI data and scikit-learn
- [scikit-learn tutorials](https://scikit-learn.org/stable/tutorial/) — official tutorials covering classification, regression, and model selection

### Video tutorials: Statistics fundamentals

StatQuest (Josh Starmer) — clear, visual explanations of statistics and ML:

1. [The Main Ideas of Fitting a Line to Data](https://youtu.be/PaFPbb66DxQ) (StatQuest, ~12 min) — least squares and linear regression basics
2. [Multiple Regression, Clearly Explained](https://youtu.be/zITIFTsivN8) (StatQuest, ~14 min) — extending to multiple predictors
3. [Using Linear Models for t-tests and ANOVA](https://youtu.be/NF5_btOaCig) (StatQuest, ~11 min) — the GLM framework

### Video tutorials: Machine learning

3Blue1Brown neural networks series:

1. [But what is a neural network?](https://youtu.be/aircAruvnKk) (3Blue1Brown, ~19 min) — visual introduction to neural networks
2. [Gradient descent, how neural networks learn](https://youtu.be/IHZwWFHWa-w) (3Blue1Brown, ~21 min) — backpropagation and optimization
3. [Full Neural Networks playlist](https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi) (3Blue1Brown, 4 videos)

Additional ML tutorials:

- [PCA Clearly Explained](https://youtu.be/_UVHneBUBW0) (StatQuest, ~20 min) — dimensionality reduction intuition
- [What is SVD?](https://youtu.be/CpD9XlTu3ys) (Serrano.Academy, ~8 min) — singular value decomposition
- [Neuromatch Academy: Machine Learning GLM playlist](https://www.youtube.com/playlist?list=PLkBQOLLbi18NQvqJOvyUxeaOwuEICnWB6) (9 videos) — GLMs in neuroscience context

### Mixed-effects models for neuroscience

- [Mixed-effects models (Statistical Models in Psychology and Neuroscience)](https://psyteachr.github.io/stat-models-v2/mixed-effects.html) — R-focused tutorial on random intercepts, slopes, and crossed effects
- [Mixed models and trial-level data (Python EEG notebook)](https://eeg.neurokinetikz.com/notebooks/nb-6-2-lmm/) — practical `statsmodels` and `lme4` examples for EEG analysis
- [Linear Mixed Effects Models (statsmodels)](https://www.statsmodels.org/stable/mixed_linear.html) — official documentation for Python's `MixedLM`

---

## Mathematical Foundations
**[General]**

### Video tutorials: Linear algebra

3Blue1Brown's "Essence of Linear Algebra" series — exceptional visual intuitions:

1. [Full playlist](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab) (16 videos, ~3.5 hr total)
2. [Vectors](https://youtu.be/fNk_zzaMoSs) (~10 min) — what vectors really are
3. [Linear combinations, span, and basis](https://youtu.be/k7RM-ot2NWY) (~10 min)
4. [Matrix multiplication as composition](https://youtu.be/XkY2DOUCWMU) (~10 min)

### Video tutorials: Fourier analysis & signal processing

- [But what is the Fourier Transform?](https://youtu.be/spUNpyF58BY) (3Blue1Brown, ~20 min) — visual introduction
- [But what is a Fourier series?](https://youtu.be/r6sGWTCMz2k) (3Blue1Brown, ~25 min) — from heat flow to drawing with circles

---

## Data Standards & Sharing
**[iEEG]** | **[Single-unit/Oscillations]** | **[General]**

### Neurodata Without Borders (NWB) & DANDI

- [NWB Overview](https://nwb-overview.readthedocs.io/) — introduction to the NWB data standard for neurophysiology
- [PyNWB tutorials](https://pynwb.readthedocs.io/en/latest/tutorials/) — reading, writing, and exploring NWB files in Python
- [DANDI Archive](https://dandiarchive.org/) — NIH-supported archive for publishing neurophysiology datasets in NWB format
- [DANDI documentation](https://docs.dandiarchive.org/) — guides on creating Dandisets, validating NWB files, and uploading data
- [NWB training materials](https://nwb.org/training-materials/) — official table of tutorials with video links

### Video tutorials: NWB & DANDI

- [NWB Data Conversion Workshop 2024 recordings](https://www.youtube.com/@NeurodataWithoutBorders) — full workshop covering NWB GUIDE, NeuroConv, electrophysiology, and DANDI upload
- [NWB & DANDI Tutorial at COSYNE 2024](https://nwb.org/events/cosyne-2024/) — 1.5 hr hands-on tutorial

### Brain Imaging Data Structure (BIDS)

- [BIDS Specification](https://bids-specification.readthedocs.io/) — standard for organizing and describing neuroimaging data (MRI, MEG, EEG, iEEG)
- [BIDS-iEEG extension](https://bids-specification.readthedocs.io/en/stable/modality-specific-files/intracranial-electroencephalography.html) — specific guidance for intracranial EEG datasets

---

## Programming & Scientific Python
**[General]**

### Introductions to coding

1. [Programming with Python (Software Carpentry)](https://swcarpentry.github.io/python-novice-inflammation/) — hands-on introduction to Python built around scientific data analysis
2. [Plotting and Programming in Python (Software Carpentry)](https://swcarpentry.github.io/python-novice-gapminder/) — introductory Python 3 programming and data visualization with the Gapminder dataset
3. [Python for the Practicing Neuroscientist](https://mark-kramer.github.io/Case-Studies-Python/01.html) — Mark Kramer & Uri Eden's interactive Python using neural recordings
4. [Research Software Engineering with Python](https://third-bit.com/py-rse/) — from basic Git through project structure, testing, and packaging

### Advanced neuroscience-focused resources

- [Neural Data Science in Python](https://neuraldatascience.io/intro.html) — Aaron Newman's comprehensive textbook integrating Python, data science workflows, and neuroscience data
- [iBOTS Learning Platform](https://learn.ibots-bonn.de/docs/) — Free neuroscience-focused course catalog from the University of Bonn covering Python, electrophysiology analysis (spikes, LFP, EEG/MEG with MNE, Elephant, SpikeInterface), neuroinformatics, and deep learning.

### Data visualization

- [Data Visualization (iBOTS)](https://learn.ibots-bonn.de/docs/intro_python_long/04_data_visualization/) — Matplotlib and Seaborn tutorials including raster plots and PSTHs for spike data
- [Introduction to Spike Train Data](https://neuraldatascience.io/single-unit/intro-spike-trains/) — visualizing spike trains as raster plots and PSTHs

### Introduction to Jupyter

- [Teaching and Learning with Jupyter](https://github.com/jupyter4edu/jupyter-edu-book) — handbook on using Jupyter notebooks effectively

### Statistics textbooks

- [Statistical Thinking for the 21st Century](https://statsthinking21.github.io/statsthinking21-core-site/) — Russell Poldrack's modern textbook on statistical modeling, resampling, and reproducible inference

---

## Git & Reproducible Workflows
**[General]**

### Git tutorials

- [Git for Scientists](https://gitforsci.github.io/website/intro.html) — four-hour hands-on workshop covering Git and GitHub through RStudio's GUI
- [Git and GitHub (NCEAS coreR)](https://learning.nceas.ucsb.edu/2024-10-coreR/session_07.html) — R-focused Git tutorial with RStudio integration
- [Curating Research Assets: A Tutorial on Git](https://doi.org/10.1177/2515245918754826) — Vuorre & Curley's beginner-friendly paper on Git for researchers
- [GitHub Skills](https://skills.github.com/) — interactive courses for learning Git and GitHub features

### Video tutorials: Git & version control

1. [Best computing practices and version control with git](https://youtu.be/7KCqpL0cde8) (Solis-Lemus lab, ~23 min) — reproducibility, git basics, forks, conflicts, and pull requests
2. [Good Scientific Code Workshop](https://youtu.be/x3swaMSCcYk) (Patrick Mineault, ~1.5 hr) — comprehensive workshop on code organization, testing, and version control

### Project organization & code quality

- [The Good Research Code Handbook](https://goodresearch.dev/index.html) — practical software engineering and project organization for research code
- [Experimentology](https://experimentology.io/) — open science approaches to experimental psychology methods, study design, and reproducible reporting

---

## High-Performance Computing at Rutgers
**[General]**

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

---

## Additional Video Resources by Topic

### Neuromatch Academy playlists

The [Neuromatch Academy YouTube channel](https://www.youtube.com/@NeuromatchAcademy) hosts the full computational neuroscience curriculum:

- [CompNeuro Outros playlist](https://www.youtube.com/playlist?list=PLOQjTkBE3wTKKUP76TDWxfOgvdA9e-Ad9) — summary lectures on model types, model fitting, GLMs, deep learning, biological neuron models, Bayesian decisions, reinforcement learning, and network causality

### MIT OpenCourseWare

- [MIT 9.40 Introduction to Neural Computation](https://ocw.mit.edu/courses/9-40-introduction-to-neural-computation-spring-2018/) — full course with lecture videos on neural coding, learning, and networks
