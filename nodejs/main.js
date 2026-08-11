import { knightMoves } from './knight.js';

console.log('=== TEST SUITE: ODIN KNIGHTS TRAVAILS ===\n');

// Test Case 1: 1 Langkah
knightMoves([0, 0], [1, 2]);

// Test Case 2: 2 Langkah
knightMoves([0, 0], [3, 3]);

// Test Case 3: Dari Tengah Papan
knightMoves([3, 3], [4, 3]);

// Test Case 4: Ujung ke Ujung Papan (0,0 ke 7,7)
knightMoves([0, 0], [7, 7]);