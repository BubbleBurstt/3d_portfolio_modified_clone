import skyScene from "../assets/3d/sky.glb";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

const Sky = ({ isRotating }) => {
  const sky = useGLTF(skyScene);
  const skyRef = useRef();

  useFrame((_, delta) => {
    if (isRotating) {
      skyRef.current.rotation.y += 0.15 * delta;
    }
  });
  return (
    <mesh ref={skyRef}>
      {/* <primitive>
      A Rect three fiber tag
      doesn't create a new object from scratch.
      takes massive complex 3D file and dumps it into the scene. 
      
      object attribute:
        says which object to use for the primitive*/}
      <primitive object={sky.scene} />
    </mesh>
  );
};

export default Sky;
