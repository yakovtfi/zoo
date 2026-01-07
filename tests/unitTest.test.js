import test from 'node:test'
import assert from 'node:assert/strict';

import Animal from "../classes/animal.js";
import Cat from "../classes/cat.js";
import Dog from "../classes/dog.js";
import Zoo from '../classes/zoo.js';

let dog = new Dog("dog")
let cat =  new Cat("cat")
let zoo = new Zoo()
zoo.addAnimal(dog)
zoo.addAnimal(cat)

test("check energy above 100",()=>{assert.equal(dog.eat(200),"energy")})
test("check input -amount error",()=>{assert.throws(()=>cat.eat(-100),
    {message:"this number could not be a positive!"})})

test ("dog speak", ()=>{assert.equal(dog.speak(), "woof")})
test ("cat speak", ()=>{assert.equal(cat.speak(), "meow!")})

test("add animal to zoo",()=>{assert.throws(()=> zoo.addAnimal("blaab"),
    {message:"you need enter only an instance of Animal"})})

test("make all speed!",()=>{assert.deepEqual(zoo.makeAllSpeak(),["woof", "meow!"])})