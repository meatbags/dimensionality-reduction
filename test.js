// standardise date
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
  let data = args;
  let size = args.length;
  let mat = new Array(size * size).fill();
  let map = {};
  for (let i=0; i<size; i++) {
    for (let j=0; j<size; j++) {
      let idx = j * size + i;
      if (map[idx]) continue;
      let jdx = i * size + j;
      map[idx] = 1;
      map[jdx] = 1;
      if (idx == jdx) {
        mat[idx] = sample_variance(args[i]);
      } else {
        mat[idx] = covariance(args[i], args[j]);
        mat[jdx] = mat[idx];
      }
    }
  }
  return mat;
}

console.log( covariance_matrix(
  [ 80, 63, 100 ],
  [ 70, 20, 50 ]
) );

console.log( covariance_matrix(
  [ 2, 3, 4 ],
  [ 5, 8, 1 ],
  [ 9, 7, 5 ],
) );

/*
// random 5d data in the range [-1, 1]
let samples = 100;
let dims = 5;
let data = new Array(dims).fill().map(_ => 
  new Array(samples).fill().map(_ => 
    Math.random() * 2 - 1
  )
);

// standardise
data = data.map(values => standardise(values));

// make covariance matrix


console.log(data);
*/