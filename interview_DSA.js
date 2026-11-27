// Find second smallest and largest number in array
function findSecondSmallestAndLargestNumber(arr, isFirst) {
  if (arr.length < 2) {
    return; // Array must have greater than 2 elements
  }
  // Execute forst approch
  if (isFirst) {
    let smallest = Infinity;
    let secondSmallest = Infinity;
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (let num of arr) {
      // Smallest
      // Check if num is less than smallest, then secondSmallest is smallest, smallest is num
      if (num < smallest) {
        secondSmallest = smallest;
        smallest = num;
      }
      // check if num is less than secondSmallest and num is not smallest, secondSmallest is num
      else if (num < secondSmallest && num !== smallest) {
        secondSmallest = num;
      }

      // Largest
      if (num > largest) {
        secondLargest = largest;
        largest = num;
      } else if (num > secondLargest && num !== largest) {
        secondLargest = num;
      }
    }
    return {
      secondSmallest: secondSmallest === Infinity ? null : secondSmallest,
      secondLargest: secondLargest === -Infinity ? null : secondLargest,
    };
  } else {
    const uniuqeSorted = [...new Set(arr.sort((a, b) => a - b))];
    return {
      secondSmallest: uniuqeSorted[1],
      secondLargest: uniuqeSorted[uniuqeSorted.length - 2],
    };
  }
}
// Example
/* console.log(
  findSecondSmallestAndLargestNumber(
    [2, 1, 4, 6, 7, 8, 3, 15, 1, 54, 7, 5, 13, 17, 8, 6],
    false,
  ),
);*/
// Output
/* { secondSmallest: 2, secondLargest: 17 } */

// Remove duplicate elements in the array
function removeDuplicates(arr, isFirst) {
  if (!arr.length) {
    return; // Array is empty
  }
  if (isFirst) {
    let uniques = [];
    for (let item of arr) {
      if (!uniques.includes(item)) {
        uniques.push(item);
      }
    }
    return uniques;
  } else {
    let uniques = [...new Set(arr)];
    return uniques;
  }
}

// Example
// console.log(removeDuplicates([2, 1, 4, 6, 7, 8, 3, 1, 2, 4, 8], true));
// Output
// [2, 1, 4, 6, 7, 8, 3]

// Find most repeated item, and who wins if multiple repeated items
function findMostRepeated(arr, isFirst) {
  if (!arr.length) {
    return; //Array is empty
  }
  if (isFirst) {
    const frequency = {};
    let maxCount = 0;
    let winners = [];

    for (const item of arr) {
      frequency[item] = (frequency[item] || 0) + 1;
      if (frequency[item] > maxCount) {
        maxCount = frequency[item];
        winners = [item];
      } else if (frequency[item] === maxCount) {
        winners.push(item);
      }
    }
    return {
      winners: [...new Set(winners)],
      count: maxCount,
    };
  } else {
    let map = new Map();

    arr.forEach((item) => {
      map.set(item, (map.get(item) || 0) + 1);
    });
    const maxCount = Math.max(...map.values());
    const winners = [...map.entries()]
      .filter(([key, count]) => count === maxCount)
      .map(([key]) => key);
    return {
      winners,
      count: maxCount,
    };
  }
}

// Example
console.log(
  findMostRepeated(
    [3, "Google", "Meta", "Google", "Facebook", "LinkedIn", "Meta", "Google"],
    false,
  ),
);
// Output
/* {['Google'], count:3} */
