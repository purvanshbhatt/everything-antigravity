# Fuzz Harness Examples

One minimal harness per engine, plus a structured-input variant where the API
offers one. Replace the parser calls with the function under test. Confirm
package names and versions against each tool's current README.

## C and C++: libFuzzer (also builds for AFL++)

```cpp
// fuzz/parse_fuzzer.cc
#include <cstddef>
#include <cstdint>
#include "parser.h"

extern "C" int LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {
  parser_result result;
  if (parser_parse(data, size, &result) == 0) {
    parser_free(&result);
  }
  return 0;  // non-zero return values are reserved
}
```

Several typed arguments from one byte buffer:

```cpp
#include <cstdint>
#include <string>
#include <vector>
#include <fuzzer/FuzzedDataProvider.h>
#include "codec.h"

extern "C" int LLVMFuzzerTestOneInput(const uint8_t *data, size_t size) {
  FuzzedDataProvider provider(data, size);
  int flags = provider.ConsumeIntegralInRange<int>(0, 7);
  std::string name = provider.ConsumeRandomLengthString(64);
  std::vector<uint8_t> body = provider.ConsumeRemainingBytes<uint8_t>();
  codec_decode(name.c_str(), flags, body.data(), body.size());
  return 0;
}
```

Skipping a checksum only in fuzz builds:

```cpp
#ifndef FUZZING_BUILD_MODE_UNSAFE_FOR_PRODUCTION
  if (computed_crc != header.crc) return ERR_CHECKSUM;
#endif
```

## C: AFL++ persistent mode (when not using the libFuzzer-style entry)

```c
// fuzz/afl_harness.c  (build with afl-clang-fast; run: afl-fuzz -i seeds -o findings -- ./harness)
#include <stddef.h>
#include <unistd.h>
#include "parser.h"

__AFL_FUZZ_INIT();

int main(void) {
#ifdef __AFL_HAVE_MANUAL_CONTROL
  __AFL_INIT();
#endif
  unsigned char *buf = __AFL_FUZZ_TESTCASE_BUF;
  while (__AFL_LOOP(10000)) {
    int len = __AFL_FUZZ_TESTCASE_LEN;
    parser_result result;
    if (parser_parse(buf, (size_t)len, &result) == 0) {
      parser_free(&result);
    }
  }
  return 0;
}
```

## Rust: cargo-fuzz

```rust
// fuzz/fuzz_targets/parse.rs
#![no_main]
use libfuzzer_sys::fuzz_target;

fuzz_target!(|data: &[u8]| {
    if let Ok(text) = std::str::from_utf8(data) {
        let _ = my_crate::parse(text);
    }
});
```

Structured input with `arbitrary` (enable the `arbitrary-derive` feature of
`libfuzzer-sys` in `fuzz/Cargo.toml`), plus a round-trip property:

```rust
#![no_main]
use libfuzzer_sys::{arbitrary::Arbitrary, fuzz_target};

#[derive(Arbitrary, Debug)]
struct Image {
    width: u8,
    height: u8,
    pixels: Vec<u8>,
}

fuzz_target!(|image: Image| {
    if let Ok(encoded) = my_crate::encode(image.width, image.height, &image.pixels) {
        let decoded = my_crate::decode(&encoded).expect("encoder output must decode");
        assert_eq!(decoded.pixels(), &image.pixels[..]);
    }
});
```

## Python: Atheris

```python
# fuzz/fuzz_parse.py
import sys

import atheris

with atheris.instrument_imports():
    import my_package.parser as parser


def TestOneInput(data: bytes) -> None:
    provider = atheris.FuzzedDataProvider(data)
    text = provider.ConsumeUnicodeNoSurrogates(len(data))
    try:
        parser.parse(text)
    except parser.ParseError:
        pass  # the documented failure mode; anything else is a finding


if __name__ == "__main__":
    atheris.Setup(sys.argv, TestOneInput)
    atheris.Fuzz()
```

## Java: Jazzer

Standalone entry point:

```java
// src/fuzz/java/com/example/ParseFuzzer.java
package com.example;

import com.code_intelligence.jazzer.api.FuzzedDataProvider;

public class ParseFuzzer {
  public static void fuzzerTestOneInput(FuzzedDataProvider data) {
    String input = data.consumeRemainingAsString();
    try {
      Parser.parse(input);
    } catch (ParseException expected) {
      // documented failure mode
    }
  }
}
```

JUnit 5 integration (dependency `com.code_intelligence:jazzer-junit`). Without
the `JAZZER_FUZZ` environment variable the test replays saved inputs as a
regression test; with `JAZZER_FUZZ=1` it fuzzes:

```java
import com.code_intelligence.jazzer.api.FuzzedDataProvider;
import com.code_intelligence.jazzer.junit.FuzzTest;

class ParserFuzzTest {
  @FuzzTest(maxDuration = "2m")
  void parseNeverThrowsUnexpectedly(FuzzedDataProvider data) {
    try {
      Parser.parse(data.consumeRemainingAsString());
    } catch (ParseException expected) {
      // documented failure mode
    }
  }
}
```

## Go: native fuzzing

```go
// parser/parse_fuzz_test.go
package parser

import "testing"

func FuzzParse(f *testing.F) {
	f.Add([]byte(`{"key":"value"}`))
	f.Fuzz(func(t *testing.T, data []byte) {
		doc, err := Parse(data)
		if err != nil {
			return
		}
		if _, err := Parse(doc.Bytes()); err != nil {
			t.Fatalf("re-parse of serialized output failed: %v", err)
		}
	})
}
```

## Dictionary file

```text
# fuzz/parse.dict  (one token per line; accepted by libFuzzer -dict= and AFL++ -x)
"{"
"}"
"\"key\""
kw_true="true"
kw_null="null"
magic_png="\x89PNG"
```

## Directory layout

```text
fuzz/
├── README.md             # authorization basis, security contact, how to run
├── parse_fuzzer.cc       # one harness per input format
├── parse.dict
├── seeds/parse/          # small, public or synthetic valid samples
├── corpus/parse/         # grown by the fuzzer; cached, pruned with -merge=1
└── regressions/parse/    # minimized inputs for fixed bugs; replayed in CI
```

## Properties worth asserting in a harness

| Property | Example |
| :--- | :--- |
| No crash, no sanitizer report | The default; needs no extra code |
| Round trip | `decode(encode(x)) == x` |
| Idempotence | `normalize(normalize(x)) == normalize(x)` |
| Differential | Two implementations agree on accept or reject, and on the result |
| Invariants | Output length within the declared bound; indexes within range |
