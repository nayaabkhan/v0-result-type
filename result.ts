type Result<V, E> =
  { ok: true; value: V } |
  { ok: false; error: E };

function ok<V>(v: V): Result<V, never> {
  return { ok: true, value: v };
}

function err<E>(e: E): Result<never, E> {
  return { ok: false, error: e };
}

function divide(n: number, d: number) {
  if (d === 0) {
    return err("Divide by 0");
  }
  return ok(n / d);
}

function unwrap_or_default<V, E>(r: Result<V, E>, d: V) {
  if (r.ok) {
    return r.value;
  }

  return d;
}

function main() {
  const result = divide(20, 10);
  const value = unwrap_or_default(result, 0);

  console.log(value);
}

main();
