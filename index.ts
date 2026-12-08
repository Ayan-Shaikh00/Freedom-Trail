
function findRotateSteps(ring: string, key: string): number {
    const n = ring.length;
    const m = key.length;

    const memo: number[][] = Array.from(
        { length: m },
        () => Array(n).fill(-1)
    );

    // Store positions of each character
    const positions = new Map<string, number[]>();

    for (let i = 0; i < n; i++) {
        const char = ring[i];

        if (!positions.has(char)) {
            positions.set(char, []);
        }

        positions.get(char)!.push(i);
    }

    function dp(keyIndex: number, ringIndex: number): number {
        if (keyIndex === m) return 0;

        if (memo[keyIndex][ringIndex] !== -1) {
            return memo[keyIndex][ringIndex];
        }

        let minSteps = Infinity;

        const targetPositions = positions.get(key[keyIndex])!;

        for (const pos of targetPositions) {

            // Clockwise rotation
            const clockwise = (pos - ringIndex + n) % n;

            // Anticlockwise rotation
            const anticlockwise = (ringIndex - pos + n) % n;

            const rotation = Math.min(
                clockwise,
                anticlockwise
            );

            const totalSteps =
                rotation +
                1 +
                dp(keyIndex + 1, pos);

            minSteps = Math.min(minSteps, totalSteps);
        }

        memo[keyIndex][ringIndex] = minSteps;

        return minSteps;
    }

    return dp(0, 0);
}


// Examples
console.log(findRotateSteps("godding", "gd"));
// Output: 4

console.log(findRotateSteps("godding", "godding"));
// Output: 13
