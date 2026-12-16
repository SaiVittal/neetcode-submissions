class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        let low = 0;
        let high = nums.length - 1;

        while(low < high){
            let mid = low + Math.floor((high - low)/2);

            if(nums[mid] > nums[high]){
                // Minimum is strictly after mid
                low = mid + 1;
            }
            else{
                // Minimum is at mid or to the left of mid
                high = mid;
            }
        }
        return nums[low];
    }
}
