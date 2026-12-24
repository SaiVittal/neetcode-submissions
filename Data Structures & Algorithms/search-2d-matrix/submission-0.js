class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let rows = matrix.length;
        let cols = matrix[0]?.length ?? 0;
        if(rows === 0 || cols === 0) return false;
        let low = 0;
        let high = rows*cols - 1;

        while(low <= high){
            let mid = low + Math.floor((high - low)/2);
            let row = Math.floor(mid/cols);
            let col = mid % cols;
            let value = matrix[row][col];
            if(value === target) return true;
            if(value < target) low = mid + 1;
            else high = mid - 1;
        }
        return false;
    }
}
