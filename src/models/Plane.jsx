import { useEffect, forwardRef } from "react";
import planeScene from "../assets/3d/plane.glb";
import { useAnimations, useGLTF } from "@react-three/drei";

const Plane = forwardRef(({ isRotating, ...props }, ref) => {
  const { scene, animations } = useGLTF(planeScene);
  const { actions } = useAnimations(animations, scene);

  useEffect(() => {
    const action = actions["Take 001"];
    if (!action) return;

    const fadeDuration = 1.2;
    if (isRotating) {
      action.reset();
      action.fadeIn(fadeDuration);
      action.play();
    } else {
      action.fadeOut(fadeDuration);
    }
  }, [actions, isRotating]);

  return (
    <mesh {...props} ref={ref}>
      {/* Here the object attribute is not getting like sky.scene because sky.scene has no individual part that can be 
      modified or accessed. But plane.glb has individual parts which can be animated separately so we use it using 
      object destructuring
      - <mesh> doesn't allow custom properties to be received. */}
      <primitive object={scene} />
    </mesh>
  );
});

export default Plane;
