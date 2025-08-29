import { BufferGeometry, Float32BufferAttribute, Points, PointsMaterial, Scene } from "three";

export class Starfield {
    private declare starField: Points;

    constructor(
        private readonly scene: Scene,
        private readonly starQty: number = 20000,
        private readonly range: number = 1000
    ) {
        this.createStarFields()
    }

    private createStarFields(): void {
        const positions = new Float32Array(this.starQty * 3); //posiciones de las estrellas en 3D

        for (let i = 0; i < this.starQty; i++) {
            positions[i * 3] = Math.random() * this.range - this.range / 2 // x posición
            positions[i * 3 + 1] = Math.random() * this.range - this.range / 2 // y posición
            positions[i * 3 + 2] = Math.random() * this.range - this.range / 2 // z posición
        }

        const geometry = new BufferGeometry()
        geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))

        const material = new PointsMaterial({
            color: 0xff0000,
            size: 1,
            transparent: true,
            opacity: 0.6,
            depthTest: true,
        })

        this.starField = new Points(geometry, material)

        this.scene.add(this.starField)
    }
}