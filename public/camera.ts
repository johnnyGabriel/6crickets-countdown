interface DesiredCharacteristics {
    subjectDistanceRange: [number, number],
    lightLevelRange: [number, number]
}

interface Camera {
    subjectDistanceRange: [number, number],
    lightLevelRange: [number, number]
}

const chooseCamera = (desired: DesiredCharacteristics, cameras: Camera[]) => {
    
    const matchedCameras = cameras.filter(camera => {

        const [minLight, maxLight] = desired.lightLevelRange;
        const [minDistance, maxDistance] = desired.subjectDistanceRange;
        
        const matchSubjectDistance = camera.subjectDistanceRange.some(
            distance => (distance >= minDistance) && (distance <= maxDistance)
        );
        const matchLightLevel = camera.lightLevelRange.some(
            level => (level >= minLight) && (level <= maxLight)
        );

        return matchLightLevel && matchSubjectDistance;

    });

    return matchedCameras;
    
}

/* TESTS */

const cameras: Camera[] = [
    { lightLevelRange: [5, 10], subjectDistanceRange: [2.5, 5] },
    { lightLevelRange: [8, 12], subjectDistanceRange: [4, 6] },
    { lightLevelRange: [12, 20], subjectDistanceRange: [6, 10] },
]

const desiredCharacteristics: DesiredCharacteristics[] = [
    { lightLevelRange: [0, 10], subjectDistanceRange: [0, 5] },
    { lightLevelRange: [15, 30], subjectDistanceRange: [8, 10] },
    { lightLevelRange: [1, 4], subjectDistanceRange: [0, 3] }
];

desiredCharacteristics.forEach(characteristics => {
    console.log(
`Desired Capabilities: ${JSON.stringify(characteristics)}
${
    (chooseCamera(characteristics, cameras))
        .map(x => `-> ${JSON.stringify(x)}`).join('\n')
    }
------------------`);
});
