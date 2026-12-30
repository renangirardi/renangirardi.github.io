describe('broken on purpose, to show the CI red', () => {
  it('fails', () => {
    expect(1).toBe(2);
  });
});
