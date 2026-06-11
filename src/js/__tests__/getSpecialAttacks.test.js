import { getSpecialAttacks } from "../app";

test("Добавляет описание по умолчанию при его отсутствии", () => {
  const character = {
    special: [{ id: 9, name: "Удар без описания", icon: "http://..." }]
  };
  expect(getSpecialAttacks(character)).toEqual([
    {
      id: 9,
      name: "Удар без описания",
      description: "Описание недоступно",
      icon: "http://..."
    }
  ]);
});

test("Не изменяет существующее описание", () => {
  const character = {
    special: [
      {
        id: 8,
        name: "Атака с описанием",
        icon: "http://...",
        description: "Это подробное описание."
      }
    ]
  };
  expect(getSpecialAttacks(character)[0].description).toBe(
    "Это подробное описание."
  );
});
