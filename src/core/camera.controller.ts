import { Spaceship } from './spaceship';
import { PerspectiveCamera, Vector3 } from "three";

export class CameraController {
    private readonly offset: Vector3 = new Vector3(0, 4, -8)

    constructor(private readonly perspectiveCamera: PerspectiveCamera, private readonly spaceship: Spaceship) {

    }

    public update(): void {
        if ( !this.spaceship.model) return

        const rotateOffset = this.offset.clone().applyQuaternion(this.spaceship.model.quaternion)
        const desiredPPosition = this.spaceship.model.position.clone().add(rotateOffset)

        this.perspectiveCamera.position.lerp(desiredPPosition, 0.1)

        this.perspectiveCamera.lookAt(this.spaceship.model.position)
    }
}