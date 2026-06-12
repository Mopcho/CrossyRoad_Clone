import * as THREE from 'three';
import { Grass } from './Grass';
import { Tree } from './Tree';
import { Road } from './Road';

export const metadata = [
    {
        type: "forest",
        trees: [
            { tileIndex: -3, height: 50 },
            { tileIndex: 2, height: 30 },
            { tileIndex: 5, height: 50 },
        ]
    },
    {
        type: "car",
        direction: false,
        speed: 1,
        vehicles: [{ initialTileIndex: 2, color: 0xff0000 }]
    }
]

export const map = new THREE.Group();

export function initializeMap() {
    const grass = Grass(0);
    map.add(grass);

    addRows();
}

export function addRows() {
    metadata.forEach((rowData, index) => {
        const rowIndex = index + 1; 
        
        if (rowData.type === 'forest') {
            const grass = Grass(rowIndex);
            
            rowData.trees.forEach(treeData => {
                const tree = Tree(treeData.tileIndex, treeData.height);
                grass.add(tree);
            })

            map.add(grass);
        } else if (rowData.type === 'car') {
            const road = Road(rowIndex);

            rowData.vehicles?.forEach((vehicle) => {
                const car = Car(
                    vehicle.initialTileIndex,
                    rowData.direction,
                    vehicle.color
                )
                road.add(car);
            })

            map.add(road);
        }
    })
}