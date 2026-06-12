import * as THREE from 'three';
import { tileSize, tilesPerRow } from '../constants';

export function Road(rowIndex: number) {
    const road = new THREE.Mesh(
        new THREE.BoxGeometry(tileSize * tilesPerRow, tileSize),
        new THREE.MeshLambertMaterial({ color: 0x808080 })
    );

    road.position.y = rowIndex * tileSize;

    return road;
}