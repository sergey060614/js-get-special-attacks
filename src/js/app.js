export function getSpecialAttacks(character) {
  const attacks = [];

  for (const index in character.special) {
    const attackObj = character.special[index];

    const { id, name, icon, description = "Описание недоступно" } = attackObj;

    attacks.push({ id, name, description, icon });
  }

  return attacks;
}
