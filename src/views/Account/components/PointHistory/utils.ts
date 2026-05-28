export const formatPointDate = (date: string) => {
  return new Intl.DateTimeFormat("vi-VN").format(new Date(date));
};

export const formatPointDateTime = (date: string) => {
  const value = new Date(date);

  const time = new Intl.DateTimeFormat("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(value);

  const day = new Intl.DateTimeFormat("vi-VN").format(value);

  return `${time} - ${day}`;
};