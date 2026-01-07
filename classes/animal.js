export default class Animal{
    #energy
    constructor(name){
        this.name = name
        this.#energy = 100
    }
    getEnergy(){
        return this.#energy
    }
    eat(amount){
        if(amount < 0){
            throw new Error("this number could not be a positive!")
        }
        this.#energy += amount
        if(this.#energy > 100){
            this.#energy = 100
        }
        return "energy"
    }
    speak(){
        return "some animal speak!"
    }
}


