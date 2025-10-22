import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import gsap from 'gsap'
import * as dat from 'lil-gui'

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Texture Loading
 */
const loadingManager = new THREE.LoadingManager()
loadingManager.onStart = () => console.log('loading started')
loadingManager.onLoad = () => console.log('loading finished')
loadingManager.onProgress = () => console.log('loading progressing')
loadingManager.onError = () => console.log('loading error')

const textureLoader = new THREE.TextureLoader(loadingManager)
const colorTexture = textureLoader.load('textures/minecraft.png')

// Texture settings
colorTexture.generateMipmaps = false
colorTexture.minFilter = THREE.NearestFilter
colorTexture.wrapS = THREE.MirroredRepeatWrapping
colorTexture.wrapT = THREE.MirroredRepeatWrapping
colorTexture.offset.x = 0.5
colorTexture.offset.y = 0.5
colorTexture.rotation = Math.PI * 0.25

/**
 * Material
 */
const material = new THREE.MeshBasicMaterial({ map: colorTexture })

/**
 * Geometry (Pyramid)
 * ConeGeometry(radius, height, radialSegments)
 */
const geometry = new THREE.ConeGeometry(1, 2, 4)

/**
 * Mesh
 */
const parameters = { color: 'yellow' } // used for GUI color control
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

/**
 * Spin function
 */
const spin = {
    spin: () => {
        gsap.to(mesh.rotation, {
            duration: 1,
            y: mesh.rotation.y + Math.PI * 2
        })
    }
}

/**
 * GUI Controls
 */
const gui = new dat.GUI()
gui.add(mesh.position, 'y', -3, 3, 0.01).name('Elevation')
gui.add(mesh, 'visible').name('Visible')
gui.add(material, 'wireframe').name('Wireframe')
gui.addColor(parameters, 'color').name('Color').onChange(() => {
    material.color.set(parameters.color)
})
gui.add(spin, 'spin').name('Spin Pyramid')

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () => {
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3
scene.add(camera)

/**
 * Controls
 */
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Fullscreen toggle (double-click)
 */
window.addEventListener('dblclick', () =>
  !document.fullscreenElement
    ? canvas.requestFullscreen()
    : document.exitFullscreen()
)

/**
 * Animation Loop
 */
const clock = new THREE.Clock()

const tick = () => {
    const elapsedTime = clock.getElapsedTime()

    // Optional: slow rotation over time
    // mesh.rotation.y = elapsedTime * 0.2

    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()
