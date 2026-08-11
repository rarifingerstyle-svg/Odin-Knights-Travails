// 8 Kemungkinan pergerakan Kuda (L-Shape)
const KNIGHT_MOVES = [
  [2, 1], [2, -1],
  [-2, 1], [-2, -1],
  [1, 2], [1, -2],
  [-1, 2], [-1, -2]
];

// Memastikan posisi [x, y] masih di dalam papan 8x8
function isValidMove([x, y]) {
  return x >= 0 && x < 8 && y >= 0 && y < 8;
}

/**
 * Mencari jalur terpendek kuda catur dari start ke end menggunakan BFS.
 * @param {Array<number>} start - Koordinat awal [x, y]
 * @param {Array<number>} end - Koordinat tujuan [x, y]
 * @returns {Array<Array<number>>} Jalur koordinat dari start ke end
 */
export function knightMoves(start, end) {
  // Validasi input awal & akhir
  if (!isValidMove(start) || !isValidMove(end)) {
    throw new Error('Positions must be within array bounds [0,0] to [7,7].');
  }

  // Jika posisi awal sama dengan posisi akhir
  if (start[0] === end[0] && start[1] === end[1]) {
    printPath([start]);
    return [start];
  }

  // Queue untuk BFS. Setiap elemen menyimpan jalur [ [x1,y1], [x2,y2], ... ]
  const queue = [[start]];

  // Set untuk melacak node yang sudah dikunjungi agar tidak infinite loop
  const visited = new Set();
  visited.add(start.toString()); // Convert [x,y] ke string "x,y" untuk perbandingan Set

  while (queue.length > 0) {
    // Ambil jalur terdepan dari queue
    const currentPath = queue.shift();
    const currentPosition = currentPath[currentPath.length - 1];
    const [cx, cy] = currentPosition;

    // Coba 8 kemungkinan langkah kuda
    for (const [dx, dy] of KNIGHT_MOVES) {
      const nextPosition = [cx + dx, cy + dy];

      // Jika posisi valid (di dalam papan)
      if (isValidMove(nextPosition)) {
        const posKey = nextPosition.toString();

        // Jika sampai ke posisi tujuan
        if (nextPosition[0] === end[0] && nextPosition[1] === end[1]) {
          const finalPath = [...currentPath, nextPosition];
          printPath(finalPath);
          return finalPath;
        }

        // Jika belum pernah dikunjungi, tambahkan ke queue
        if (!visited.has(posKey)) {
          visited.add(posKey);
          queue.push([...currentPath, nextPosition]);
        }
      }
    }
  }

  return [];
}

/**
 * Helper untuk menampilkan format output sesuai spesifikasi Odin Project
 */
function printPath(path) {
  const movesCount = path.length - 1;
  console.log(`> knightMoves([${path[0]}],[${path[path.length - 1]}]) => You made it in ${movesCount} move${movesCount === 1 ? '' : 's'}! Here's your path:`);
  path.forEach((pos) => {
    console.log(`  [${pos[0]},${pos[1]}]`);
  });
  console.log('');
}