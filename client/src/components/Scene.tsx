import React, { Suspense } from 'react';
import { Canvas, useLoader } from '@react-three/fiber';
import { OrbitControls, Stage } from '@react-three/drei';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';

interface SceneProps {
    fileUrl: string | null;
}

const Model = ({ url }: { url: string }) => {
    const geometry = useLoader(STLLoader, url);
    return (
        <primitive object={geometry} attach="geometry">
            <meshStandardMaterial color="orange" />
        </primitive>
    );
};

const STLModel = ({ url }: { url: string }) => {
    const geom = useLoader(STLLoader, url);
    return (
        <mesh geometry={geom}>
            <meshStandardMaterial color="#6366f1" />
        </mesh>
    );
};


const Scene: React.FC<SceneProps> = ({ fileUrl }) => {
    if (!fileUrl) {
        return (
            <div className="empty-scene">
                <p>Select a file to view</p>
            </div>
        );
    }

    return (
        <Canvas shadows camera={{ position: [0, 0, 150], fov: 50 }}>
            <Suspense fallback={null}>
                <Stage environment="city" intensity={0.6}>
                    <STLModel url={fileUrl} />
                </Stage>
            </Suspense>
            <OrbitControls makeDefault />
        </Canvas>
    );
};

export default Scene;
