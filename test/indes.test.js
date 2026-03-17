import * as chai from "chai";
let { assert, expect } = chai;
chai.should();

import {
  capitalizeText,
  createArray,
  CheckPositivity,
  MathUtils,
  Mult,
  obj3,
} from "../index.js";

// 1
describe("Test capitalizeText", () => {
  it("return type string", () => {
    expect(capitalizeText("hamada")).to.be.a("string");
  });

  it("capitalize string", () => {
    expect(capitalizeText("hamada")).to.equal("HAMADA");
  });

  it("throw error if number", () => {
    expect(() => capitalizeText(12)).to.throw(TypeError);
  });

  it("accept one param only", () => {
    capitalizeText.length.should.equal(1);
  });
});

// 2
describe("Test createArray", () => {
  it("return array", () => {
    expect(createArray(3)).to.be.an("array");
  });

  it("length and include", () => {
    let result = createArray(3);
    assert.lengthOf(result, 3);
    assert.include(result, 1);
  });

  it("should style", () => {
    createArray(3).should.be.an("array").that.include(1);
  });

  it("delay 5 sec", function (done) {
    this.timeout(6000);
    setTimeout(() => {
      expect(createArray(3)).to.have.lengthOf(3);
      done();
    }, 5000);
  });

  it.skip("pending test", () => {});
});

// 3
let obj = { id: 1 };
let obj1 = { x: obj };
let obj2 = { x: obj };

describe("Test objects equality", () => {
  it("expect & should", () => {
    expect(obj1).deep.equal(obj2);
    obj1.should.deep.equal(obj2);
  });

  it("assert", () => {
    assert.deepEqual(obj1, obj2);
  });
});

//  4
describe("Test CheckPositivity", () => {
  it("x = 4", () => {
    expect(CheckPositivity(4)).to.equal(true);
    CheckPositivity(4).should.equal(true);
    assert.equal(CheckPositivity(4), true);
  });

  it("x = -1", () => {
    expect(CheckPositivity(-1)).to.equal(false);
    CheckPositivity(-1).should.equal(false);
    assert.equal(CheckPositivity(-1), false);
  });

  it("x = 0", () => {
    expect(CheckPositivity(0)).to.equal(false);
    CheckPositivity(0).should.equal(false);
    assert.equal(CheckPositivity(0), false);
  });
});

//   5
describe("Test MathUtils", () => {
  it("has sum and sub", () => {
    assert.isFunction(MathUtils.prototype.sum);
    assert.isFunction(MathUtils.sub);
  });

  it("instance of MathUtils", () => {
    let obj = new MathUtils();
    assert.instanceOf(obj, MathUtils);
  });

  it("sum returns number", () => {
    let obj = new MathUtils();
    assert.typeOf(obj.sum(2, 3), "number");
  });
});

//   6
describe("Test Mult", () => {
  it("x > 0", () => {
    assert.isAbove(5, 0);
  });

  it("result above zero", () => {
    assert.isAbove(Mult(5), 0);
  });
});

//   7
describe("Test nested object", () => {
  it("check nested value", () => {
    assert.deepInclude(obj3.a.b, { x: 1 });
  });
});
