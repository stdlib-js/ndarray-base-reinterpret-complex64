/** @license Apache-2.0 */

'use strict';

/**
* Reinterpret a single-precision complex floating-point ndarray as a real-valued single-precision floating-point ndarray containing interleaved real and imaginary components.
*
* @module @stdlib/ndarray-base-reinterpret-complex64
*
* @example
* var ones = require( '@stdlib/ndarray-base-ones' );
* var reinterpretComplex64 = require( '@stdlib/ndarray-base-reinterpret-complex64' );
*
* var x = ones( 'complex64', [ 2, 2 ], 'row-major' );
* // returns <ndarray>[ [ <Complex64>[ 1.0, 0.0 ], <Complex64>[ 1.0, 0.0 ] ], [ <Complex64>[ 1.0, 0.0 ], <Complex64>[ 1.0, 0.0 ] ] ]
*
* var out = reinterpretComplex64( x );
* // returns <ndarray>[ [ [ 1.0, 0.0 ], [ 1.0, 0.0 ] ], [ [ 1.0, 0.0 ], [ 1.0, 0.0 ] ] ]
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
