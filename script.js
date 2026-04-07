class Rectangulo {
    constructor(alto, ancho) {
        this.alto = alto;
        this.ancho = ancho;
    }
    // Get -> Crea un Atributo nuevo
    get altoAncho() {
        return "Alto: " + this.alto + " Ancho: " + this.ancho;
    }
    //Set
    set altoAncho(dimensiones) {
        this.alto = dimensiones[0];
        this.ancho = dimensiones[1];
    }
    calcArea() {
        return this.alto * this.ancho;
    }
}
const r = new Rectangulo(20, 10);
console.log(r.alto); // 20
console.log(r.ancho); // 10
console.log(r.altoAncho);
r.altoAncho = [30, 40];
console.log(r.altoAncho);