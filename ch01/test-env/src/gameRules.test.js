// src/gameRules.test.js
import test from "node:test";
import assert from "node:assert/strict";
import { addTest, addAge } from "./gameRules.js";

test("더하기 함수 테스트",
  ()=>{
    assert.equal(addTest(1,2), 3);    // addTest(1,2) 의 결과가 3과 동일하다고 주장한다.       ==> 성공
    assert.equal(addTest(10,20), 30); // addTest(10,20) 의 결과가 31과 동일하다고 주장한다. ==> 실패
  }


);

test("나이올리기 함수 테스트",
  () => {
    assert.deepEqual( addAge({name:"홍길동",age:10}, 1), {name:"홍길동",age:11} );

  }

);