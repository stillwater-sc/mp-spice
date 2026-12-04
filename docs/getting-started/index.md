# Getting started

mp-spice is header-only C++20. It composes two header-only sister libraries:

- [MTL5](https://github.com/stillwater-sc/mtl5) for linear algebra, including
  the native KLU sparse direct solver (`sparse::factorization::native_klu`);
- [Universal](https://github.com/stillwater-sc/universal) for parameterized
  number systems (`cfloat`, `posit`, ...).

MTL5 deliberately has no dependency on Universal. Everything that couples the
two lives here.

## Build

```bash
git clone https://github.com/stillwater-sc/mp-spice.git
cd mp-spice
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build -j
ctest --test-dir build --output-on-failure
```

CMake looks for an installed Universal and an installed MTL5 through
`find_package`. When it does not find one, it fetches its headers from GitHub
with FetchContent.

| option | default | builds |
|---|---|---|
| `MPSPICE_BUILD_APPLICATIONS` | ON | the demonstration programs under `applications/` |
| `MPSPICE_BUILD_TESTS` | ON | the smoke tests under `tests/` |
| `MPSPICE_MIXED_PRECISION_KLU` | ON | the `cfloat<16,5>` / `posit<16,2>` KLU paths, and the precision and quire studies |

With `-DMPSPICE_MIXED_PRECISION_KLU=OFF`, only the `double` / `float` paths
are built.

## Use local MTL5 and Universal checkouts

To build against local checkouts instead of fetching from GitHub:

```bash
cmake -B build \
  -DFETCHCONTENT_SOURCE_DIR_MTL5=../mtl5 \
  -DFETCHCONTENT_SOURCE_DIR_UNIVERSAL=../universal
```

## Run the KLU demo

The demo runs on a built-in synthetic circuit matrix, or on a real matrix from
the [SuiteSparse Matrix Collection](https://sparse.tamu.edu/):

```bash
# the built-in synthetic circuit matrix
./build/applications/klu_mixed_precision/klu_mixed_precision

# a real SuiteSparse matrix
scripts/fetch_matrices.sh                  # downloads rajat30 into ./data
./build/applications/klu_mixed_precision/klu_mixed_precision data/rajat30/rajat30.mtx
```

`scripts/fetch_matrices.sh all` also fetches the very large stress/scaling
target [`Freescale/circuit5M`](https://sparse.tamu.edu/Freescale/circuit5M).
Downloaded matrices go into `data/`, which is git-ignored.

Example output on `Rajat/rajat11` (135×135 circuit matrix, exact solution
all-ones):

```
  type              ||Ax-b||inf     ||x-1||inf
  ------------------------------------------
  double              3.553e-15      2.803e-13
  float               9.505e-07      7.176e-05
  cfloat<16,5>     solve failed: zero pivot (block singular in half precision)
  posit<16,2>         3.229e-04      1.819e-01
```

`posit<16,2>` completes the solve where `cfloat<16,5>` fails. Per-type
failures are reported, not fatal.

## Run the studies

The [mixed-precision KLU study](../mixed-precision-klu-study.md) is reproduced
with two programs; each also takes `--csv out.csv`:

```bash
./build/applications/klu_precision_study/klu_precision_study path/to/add32.mtx
./build/applications/klu_quire_study/klu_quire_study         path/to/matrix.mtx
```

## Layout

```
include/sw/mp_spice/      header-only composition (namespace sw::mp_spice)
applications/             the KLU demo and the mixed-precision studies
scripts/fetch_matrices.sh SuiteSparse matrix downloader
tests/                    smoke tests
docs/                     this site's content
docs-site/                the Astro/Starlight site that publishes it
```
