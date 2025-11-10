// Simple test to verify Jest is working
describe("Basic Test", () => {
  test("should pass a basic test", () => {
    expect(1 + 1).toBe(2);
  });

  test("should test string equality", () => {
    expect("hello").toBe("hello");
  });

  test("should test array contains", () => {
    const fruits = ["apple", "banana", "orange"];
    expect(fruits).toContain("banana");
  });
});
