'use strict';

const canvas = document.getElementById('heroCanvas');
if (canvas && typeof THREE !== 'undefined') {

    /* ==============================
       СЦЕНА, КАМЕРА, РЕНДЕРЕР
       ============================== */
    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,          // прозрачный фон
        antialias: true
    });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        40,
        canvas.clientWidth / canvas.clientHeight,
        0.1,
        100
    );
    camera.position.set(0, 1.2, 7.5);

    /* ==============================
       ОСВЕЩЕНИЕ
       ============================== */
    // Окружающий свет
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));

    // Направленный — основной
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 8, 5);
    scene.add(dirLight);

    // Акцентный розовый снизу
    const accentLight = new THREE.PointLight(0xCE5DCA, 1.5, 20);
    accentLight.position.set(-3, -1, 3);
    scene.add(accentLight);

    // Мягкий контровой
    const backLight = new THREE.DirectionalLight(0xffffff, 0.4);
    backLight.position.set(-5, 3, -5);
    scene.add(backLight);

    /* ==============================
       ЗАГРУЗКА GLB МОДЕЛИ
       ============================== */
    let model = null;

    const loader = new THREE.GLTFLoader();
    loader.load(
        'assets/image/main/Supra.glb',
        (gltf) => {
            model = gltf.scene;

            const box = new THREE.Box3().setFromObject(model);
            const center = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 4 / maxDim;

            model.scale.setScalar(scale);
            model.position.sub(center.multiplyScalar(scale));

            model.position.x += 0.8;
            model.position.y -= -1;

            scene.add(model);
        },
        undefined,
        (err) => console.warn('GLB load error:', err)
    );

    /* ==============================
       АНИМАЦИЯ — МЕДЛЕННОЕ ВРАЩЕНИЕ
       ============================== */
    const animate = () => {
        requestAnimationFrame(animate);
        if (model) {
            model.rotation.y += 0.008;
        }
        renderer.render(scene, camera);
    };
    animate();

    /* ==============================
       РЕСАЙЗ
       ============================== */
    const onResize = () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);
}
