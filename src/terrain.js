import * as THREE from 'three';

export class Terrain extends THREE.Mesh {
    constructor(width, height, widthSegments = 10, heightSegments = 10) {
        super();
        this._width = width;
        this._height = height;
        this.geometry = new THREE.PlaneGeometry(width, height, widthSegments, heightSegments);
        this.geometry.translate(width / 2, height / 2, 0); // Move origin to bottom-left corner
        this.material = new THREE.MeshStandardMaterial({ color: 0x228B22, side: THREE.DoubleSide });
   
        this.rotation.x = -Math.PI / 2; // Rotate to make it horizontal
        
        this.createTrees(1);
    
    }

    get width() {
        return this._width;
    }

    set width(value) {
        this._width = value;
        this.geometry.dispose();
        this.geometry = new THREE.PlaneGeometry(this._width, this._height, 10, 10);
        this.geometry.translate(this._width / 2, this._height / 2, 0);
    }

    get height() {
        return this._height;
    }

    set height(value) {
        this._height = value;
        this.geometry.dispose();
        this.geometry = new THREE.PlaneGeometry(this._width, this._height, 10, 10);
        this.geometry.translate(this._width / 2, this._height / 2, 0);
    }

    createTrees(count) {
        for (let i = 0; i < count; i++) {
            const tree = new THREE.Mesh(
                new THREE.ConeGeometry(0.1, 0.5, 8),
                new THREE.MeshStandardMaterial({ color: 0x006400 })
            );
            // Trees are children of terrain, so positions are in terrain's local space
            // Terrain is rotated -90° on X, and geometry is translated so origin is at bottom-left
            // Local X = World X (0 to width)
            // Local Y = World -Z (0 to -height)
            // Local Z = World Y (up, perpendicular to terrain)
            tree.position.set(
                Math.random() * this._width,   // Local X: 0 to width
                Math.random() * this._height,  // Local Y: 0 to height
                0.25                            // Local Z: above terrain surface
            );
            tree.rotation.x = Math.PI / 2; // Rotate to point up in world space
            this.add(tree);
        }
    }
}