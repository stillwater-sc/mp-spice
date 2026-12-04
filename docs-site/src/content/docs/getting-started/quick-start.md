---
title: Quick Start
description: Run the native-KLU mixed-precision demo and the precision studies, and call the study building blocks from C++
---

This guide runs the KLU demo on a circuit matrix, reproduces the studies, and
shows the composition-layer API they are built from.

## Run the KLU demo

The demo solves a built-in synthetic circuit matrix, or a real matrix from the
[SuiteSparse Matrix Collection](https://sparse.tamu.edu/), in each precision:

```bash
# the built-in synthetic circuit matrix
./build/applications/klu_mixed_precision/klu_mixed_precision

# a real SuiteSparse matrix
scripts/fetch_matrices.sh                  # downloads rajat30 into ./data
./build/applications/klu_mixed_precision/klu_mixed_precision data/rajat30/rajat30.mtx
```

Target matrices:

- [`Rajat/rajat30`](https://sparse.tamu.edu/Rajat/rajat30): small/medium demo.
- [`Freescale/circuit5M`](https://sparse.tamu.edu/Freescale/circuit5M): very
  large stress/scaling target. `scripts/fetch_matrices.sh all` fetches it too.

Matrices go into `data/`, which is git-ignored.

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

`posit<16,2>` completes the solve where `cfloat<16,5>` fails: a concrete
mixed-precision result. Per-type failures are reported, not fatal.

## Run the studies

The [mixed-precision native-KLU study](/mp-spice/studies/mixed-precision-klu/)
is reproduced with two programs. Each one also takes `--csv out.csv`:

```bash
./build/applications/klu_precision_study/klu_precision_study path/to/add32.mtx   # the comprehensive table
./build/applications/klu_quire_study/klu_quire_study         path/to/matrix.mtx  # the quire deep-dive
```

## Use the study building blocks

`<sw/mp_spice/klu_study.hpp>` holds the building blocks the studies use. It
recasts a `double` system into an arithmetic type, solves it with MTL5's
native KLU, and runs mixed-precision iterative refinement. Every residual and
forward error is computed in `double`:

```cpp
#include <cstdio>
#include <vector>

#include <mtl/io/matrix_market.hpp>
#include <universal/number/posit/posit.hpp>
#include <sw/mp_spice/klu_study.hpp>

int main(int argc, char** argv) {
    if (argc < 2) return 1;
    using namespace sw::mp_spice;
    using posit16 = sw::universal::posit<16, 2>;

    DSparse A = mtl::io::mm_read<double>(argv[1]);
    std::vector<double> b = rhs_from_ones(A);              // b = A * 1
    std::vector<double> exact(A.num_rows(), 1.0);          // so x = 1 exactly

    // Factor and solve entirely in posit<16,2>.
    solve_stats direct = direct_solve<posit16>(A, b, exact);

    // Factor once in posit<16,2>, refine with a double-precision residual;
    // the scaled variant normalizes each residual before the low-precision solve.
    solve_stats ir     = mixed_refine<posit16>(A, b, exact);
    solve_stats scaled = mixed_refine_scaled<posit16>(A, b, exact);

    for (const solve_stats& s : {direct, ir, scaled}) {
        if (s.ok) std::printf("fwd err %.3e  (%d iters)\n", s.fwd_error, s.iters);
        else      std::printf("failed: %s\n", s.error.c_str());
    }
    return 0;
}
```

Link the program against the `sw::mp_spice` CMake target, which carries the
MTL5 and Universal include paths, as the programs under `applications/` do:

```cmake
add_executable(my_study my_study.cpp)
target_link_libraries(my_study PRIVATE sw::mp_spice)
```
