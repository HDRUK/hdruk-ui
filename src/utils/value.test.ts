import { isEmpty } from "./value";

describe("isEmpty", () => {
  it.each([undefined, null, "", []])("treats %p as empty", value => {
    expect(isEmpty(value)).toBe(true);
  });

  it.each([0, false, "a", [1]])("treats %p as a value", value => {
    expect(isEmpty(value)).toBe(false);
  });
});
