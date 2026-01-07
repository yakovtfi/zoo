import Animal from "./animal.js"

export default class Zoo {
    #animals
    constructor() {
        this.#animals = []
    }
    addAnimal(animal) {
        if (!(animal instanceof Animal)) {
            throw new Error("you need enter only an instance of Animal")
        }
        this.#animals.push(animal)
    }
    makeAllSpeak() {
        const speak = []
        this.#animals.forEach(animal => {
            speak.push(animal.speak())
        })
        return speak
    }
}