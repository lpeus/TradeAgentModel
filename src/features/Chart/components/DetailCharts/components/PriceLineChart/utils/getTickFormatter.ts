export const getTickFormatter = (length: number = 0) => {
  const maxTicks = 10;
  const step = Math.ceil(length / maxTicks);

  return (value: number, index: number) => {
    if (index === length - 1) {
      return String(value);
    }
    return index % step === 0 ? String(value) : "";
  };
};
