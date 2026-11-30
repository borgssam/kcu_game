export function clamp(value, min, max){
  if(value<min) {
    return min;
  }
  if(value>max) {
    return max;
  }
  return value;
}

//2점의 거리계산 피타고라스수식활용
export function getDistance(x1, y1, x2, y2) {
  const dx = x2-x1;
  const dy = y2-y1;
//  return Math.sqrt(dx*dx+dy*dy);
  return Math.hypot(dx, dy);
}

//시작에 끝으로 몇프로 이동했을때의 값을계산
export function lerp(start, end, t) {
  return start + (end-start)*t;
}

export function randomInt(min, max) {
  const count = max - min + 1; //범위
  return Math.floor(Math.random()*count) + min;
}

//가중치 목록에서 항목을 뽑기 (1,1,2,1) //합이 5
// 가중치 목록에서 항목 하나를 확률에 따라 뽑는다
export function pickWeighted(items) {
  let totalWeight = 0;
  for (const item of items) {
    totalWeight = totalWeight + item.weight;
  }

  let target = Math.random() * totalWeight;
  for (const item of items) {
    target = target - item.weight;
    if (target < 0) {
      return item.name;
    }
  }
  return items[items.length - 1].name;
}
