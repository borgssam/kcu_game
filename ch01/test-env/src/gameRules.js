export function addTest(a,b) {
  return a+b;
}

export function addAge(player, age) {
  return {
    ...player,
    age: player.age + age
  };
}

