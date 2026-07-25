import { Suspense, useEffect, useState, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import Loader from "../components/Loader.jsx";
import Island from "../models/Island.jsx";
import Sky from "../models/Sky.jsx";
import Bird from "../models/Bird.jsx";
import Plane from "../models/Plane.jsx";
import HomeInfo from "../components/HomeInfo.jsx";

// WebGL
// An Graphics API used between web browser and GPU accessed through javascript
// help to build 2D and 3D graphics within any compatible browsers
// no plugins needed to run webGL

// Why WebGL
// normal web drawing uses CPU
// WebGL uses GPU, so :
//              3D games, simulations, animations and visual effects runs very fast.

// Three.js
// A Javascript Library that makes WebGL easier
// With three.js for creating a cube you write:
//          <!DOCTYPE html>
//
//   <!-- Load Three.js via a CDN link -->
//   <script src="https://cloudflare.com"></script>

//   <script>
//     // 1. Create the virtual world and camera setup
//     const scene = new THREE.Scene();
//     const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

//     // 2. Create the hardware renderer and inject it into the HTML page
//     const renderer = new THREE.WebGLRenderer();
//     renderer.setSize(window.innerWidth, window.innerHeight);
//     document.body.appendChild(renderer.domElement);

//     // 3. Create your cube (Shape + Material = Mesh) and add it to the scene
//     const geometry = new THREE.BoxGeometry(1, 1, 1);
//     const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 }); // Green
//     const cube = new THREE.Mesh(geometry, material);
//     scene.add(cube);

//     // 4. Move the camera backward so we can see the cube at the center
//     camera.position.z = 5;

//     // 5. Actively shoot the picture and display it on screen
//     renderer.render(scene, camera);
//   </script>

// without three.js for creating the same cube you would have to write thousands of lines low level
// code to create a cube

//install three @react-three/fiber
// React-three-fiber is a :
//    bridge that lets you write Three.js using React components
//    It is a React renderer for three.js
//    lets you to build 3D graphics on webpage using standard react code
// To generate the same cube:
// Instead of dealing with standard HTML <script> tags, CDN mirrors, and building the scene manually
// using imperative JavaScript, you rewrite the application using
//                 DECLARATIVE REACT COMPONENTS.
// Here is exactly what happens to your code and how it changes:

// 1. The Setup Drastically Shrinks
// R3F handles the renderer, the scene, and the camera automatically
// behind the scenes. Your entire index.html file turns into a clean, modern React component:jsx

// import { Canvas } from '@react-three/fiber'

// export default function App() {
//   return (
//     // <Canvas> replaces Steps 1, 2, 4, and 5 from your original code!
//     <Canvas style={{ width: '100vw', height: '100vh' }}>
//       <mesh>
//         <boxGeometry args={[1, 1, 1]} />
//         <meshBasicMaterial color="#00ff00" />
//       </mesh>
//     </Canvas>
//   )
// }

// In the vite.config.js inside the config we need to add:       assetsInclude: ["**/*.glb"]

const Home = () => {
  // useState():
  //  To let the mouse drag and make it look like it's holding the objects
  const [isRotating, setIsRotating] = useState(false);
  // use viewport.width instead
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [currentStage, setCurrentStage] = useState(1);
  const planeRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // for all devices adjustment:
  const adjustIslandForScreenSize = () => {
    let screenScale = null;
    let screenPosition = [0, -6.5, -43];
    let rotation = [0.1, 4.7, 0];
    if (windowWidth < 768) {
      screenScale = [0.8, 0.8, 0.8];
    } else {
      screenScale = [1, 1, 1];
    }
    return [screenScale, screenPosition, rotation];
  };

  const adjustPlaneForScreenSize = () => {
    let screenScale, screenPosition;
    if (windowWidth < 768) {
      screenScale = [1.5, 1.5, 1.5];
      screenPosition = [0, -1.5, 0];
    } else {
      screenScale = [3, 3, 3];
      screenPosition = [0, -4, -4];
    }
    return [screenScale, screenPosition];
  };

  const [islandScale, islandPosition, islandRotation] =
    adjustIslandForScreenSize();

  const [planeScale, planePosition] = adjustPlaneForScreenSize();
  return (
    <section className="w-full h-screen relative">
      <div className="absolute top-16 left-0 right-0 z-50 flex items-center justify-center ">
        {currentStage && <HomeInfo currentStage={currentStage} />}
      </div>

      {/* <Canvas> 
          creates the HTML Canvas: 
            It injects a native, lowercase <canvas> into the page.
            An entry point and stage for the 3D world (Initializes WebGL).
            We cannot put regular HTML tags like <div> or <h1> directly inside a <Canvas />.
            It only understands 3D objects like <mesh /> <light /> and <group />.
            Special R3F hooks like useFrame (for animation) or useThree (for scene data) can only be used
            in components that are inside <Canvas />.
          Initializes Three.js:
            It creates the THREE.WebGLRenderer, the THREE.Scene, and a default THREE.PerspectiveCamera.
          Starts the Render Loop: 
            It sets up an automatic requestAnimationFrame loop to continuously redraw the screen 
            at your monitor's refresh rate (e.g., 60Hz or 120Hz).
          Handles Resizing: 
            It listens for window resizing and automatically updates the camera's aspect ratio and renderer size
           so your 3D scene never stretches or blurs.
          Enables Event Handling: It sets up a pointer/raycasting system so you can add onClick, onPointerOver, 
          and onPointerOut directly onto your 3D objects. */}
      <Canvas
        className={`w-full h-screen bg-transparent ${isRotating ? "cursor-grabbing" : "cursor-grab"}`}
        //obect near to the camera at 0.1 won't be rendered
        //object far from camera at 1000 won't be rendered
        camera={{ near: 0.1, far: 1000 }}
        style={{ touchAction: "none" }}
      >
        {/* <Suspense>
              -built-in react component
              -used to manage asynchronous loading as 3D objects are heavy
              -without it if 3D models fail to render instantly react witll throw error
              -so it provides a fallback until compoenents finish to load like a spinner animation etc */}
        <Suspense fallback={<Loader />}>
          {/* we are using Sketchfab.com for 3D model
              we download a GLB(Graphic Language Transmission Format Binary) file
              we use gltf.pmnd.rs site to convert that .glb file into react-three-fiber components
              we get that .jsx file and save it as a component "island.jsx" in models folders. */}

          {/* <directionalLight>
             A distant source of light like sun. */}
          <directionalLight position={[1, 1, 1]} intensity={2} />

          {/* <ambientLight>
             illuminate all objects equally without casting shadows
             no position attribute needed but intensity can be changed. */}
          <ambientLight intensity={0.5} />

          {/* <pointLight /> - emits light to all direction from a single point
           like a bulb or candle 
           <pointLight 
            position={[5, 5, 5]} 
            intensity={10}       // Brightness
            distance={20}        // How far the light reaches before hitting 0 brightness
            decay={2}            // How fast the light dims as it travels (2 is realistic)
          />*/}

          {/* <spotLight /> - emits light from a point source in a cone shape
          simliar to stagelight, a beam that gets wider as it travels further from its origin
          <spotLight
            position={[10, 10, 10]}
            angle={0.15} the width of light cone(in radians).
            penumbra={1} percentage of cone edge that is blurred/softened
            decay={2} how quickly the light dims as it moves away from the source.
            distance = {0} the maximum range of the light ; 0 means infinite range.
            intensity={2} the brightness or strength of light.
            castShadow
          />*/}

          {/* <hemisphereLight>
            fills the light from top and bottom using a 2 color gradient
             */}
          <hemisphereLight
            skyColor="#b1e1ff"
            groundColor="#000000"
            intensity={1}
          />
          <Bird />
          <Sky isRotating={isRotating} />
          <Island
            position={islandPosition}
            scale={islandScale}
            rotation={islandRotation}
            isRotating={isRotating}
            setIsRotating={setIsRotating}
            setCurrentStage={setCurrentStage}
            planeRef={planeRef}
          />
          <Plane
            ref={planeRef}
            position={planePosition}
            scale={planeScale}
            isRotating={isRotating}
            rotation={[0, 1.3, 0]}
          />
        </Suspense>
      </Canvas>
    </section>
  );
};

export default Home;

// use viewport instead if window.innerWidth
