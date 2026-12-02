import * as math from 'mathjs';

// standardise data
function standardise(values) {
  let mean = values.reduce((a, b) => a + b, 0) / values.length;
  let std = Math.sqrt(values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length);
  return values.map(x => (x - mean) / std);
}

// get mean
function calc_mean(values) {
  return values.reduce((a, b) => a + b, 0) / values.length;
}

// calc pop. variance
function population_variance(values) {
  let mean = calc_mean(values);
  return values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / values.length;
}

// calc sample variance
function sample_variance(values) {
  let mean = calc_mean(values);
  return values.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / (values.length - 1);
}

// calc covariance
function covariance(x1, x2) {
  let mean_x1 = calc_mean(x1);
  let mean_x2 = calc_mean(x2);
  let sum = 0;
  for (let i=0; i<x1.length; i++) {
    sum += (x1[i] - mean_x1) * (x2[i] - mean_x2);
  }
  return sum / (x1.length - 1);
}

// generate covariance matrix
function covariance_matrix(...args) {
  let size = args.length;
  let mat = math.zeros([size, size]);
  for (let i=0; i<size; i++) {
    for (let j=i; j<size; j++) {
      if (i == j) {
        mat[i][j] = sample_variance(args[i]);
      } else {
        mat[i][j] = covariance(args[i], args[j]);
        mat[j][i] = mat[i][j];
      }
    }
  }
  return mat;
}

// random data
let data = {
  'height': [170, 165, 180, 175, 160, 172, 168, 177, 162, 158],
  'weight': [65, 59, 75, 68, 55, 70, 62, 74, 58, 54],
  'age': [30, 25, 35, 28, 22, 32, 27, 33, 24, 21],
  'gender': [1, 0, 1, 1, 0, 1, 0, 1, 0, 0]
};
console.log(data);

// standardise
for (const key in data) {
  data[key] = standardise(data[key]);
}

// covariance matrix
let cvm = covariance_matrix( ...Object.values(data) );
let ev = math.eigs( cvm );