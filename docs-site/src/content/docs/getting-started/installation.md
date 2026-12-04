---
title: Installation
description: How to build mp-spice and its MTL5 and Universal dependencies
---

mp-spice is a header-only C++20 library. Its two dependencies,
[MTL5](https://github.com/stillwater-sc/mtl5) (linear algebra) and
[Universal](https://github.com/stillwater-sc/universal) (number systems), are
both header-only. CMake first looks for installed copies with `find_package`;
when it does not find one, it fetches its headers from GitHub with
FetchContent, so you do not need to install them separately.

## Requirements

| Requirement | Minimum version |
|-------------|----------------|
| C++ standard | C++20 |
| CMake | 3.22 |

CI builds with MSVC on Windows, GCC and Clang on Linux, and Apple Clang on
macOS.

## Clone and build

```bash
git clone https://github.com/stillwater-sc/mp-spice.git
cd mp-spice

cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j
```

## Run the tests

```bash
ctest --test-dir build --output-on-failure
```

The smoke test checks that MTL5's native KLU solves a small block-triangular
system in `double`, `float`, `cfloat<16,5>` and `posit<16,2>` through the
MTL5 + Universal composition.

## Build options

| Option | Default | Effect |
|--------|---------|--------|
| `MPSPICE_BUILD_APPLICATIONS` | ON | Build the demonstration programs under `applications/` |
| `MPSPICE_BUILD_TESTS` | ON | Build the smoke tests under `tests/` |
| `MPSPICE_MIXED_PRECISION_KLU` | ON | Enable the `cfloat<16,5>` / `posit<16,2>` KLU paths and the precision and quire studies |

With `-DMPSPICE_MIXED_PRECISION_KLU=OFF`, only the `double` / `float` paths
are built.

## Use local MTL5 and Universal checkouts

To build against local checkouts instead of fetching from GitHub:

```bash
cmake -B build \
  -DFETCHCONTENT_SOURCE_DIR_MTL5=../mtl5 \
  -DFETCHCONTENT_SOURCE_DIR_UNIVERSAL=../universal
```

## Repository layout

```
applications/klu_mixed_precision/   # the KLU mixed-precision demo
applications/klu_*_study/           # the mixed-precision studies
include/sw/mp_spice/                # shared composition-layer headers
scripts/fetch_matrices.sh           # SuiteSparse matrix downloader
tests/                              # smoke tests
docs/                               # roadmap and study write-ups
docs-site/                          # this documentation site
```
